import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const PORT = 3098;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const CDP_PORT = 9338;
const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function walkFiles(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkFiles(full));
    else out.push(full);
  }
  return out;
}

function assertImagesAreWebp() {
  const publicDir = path.join(process.cwd(), "public");
  const imagesDir = path.join(publicDir, "images");
  const allImgFiles = walkFiles(imagesDir);
  const nonWebp = allImgFiles.filter((f) => !f.toLowerCase().endsWith(".webp"));
  if (nonWebp.length > 0) {
    throw new Error(`Found non-WebP files under public/images: ${nonWebp.slice(0, 5).join(", ")}`);
  }
  for (const sc of ["hero-zoom.webp", "aerial-frame.webp", "creator-bts.webp", "studio-warm.webp"]) {
    if (!fs.existsSync(path.join(publicDir, "images/scenes", sc))) {
      throw new Error(`Missing public/images/scenes/${sc}`);
    }
  }
  const catalog = JSON.parse(fs.readFileSync(path.join(process.cwd(), "src/data/catalog.json"), "utf8"));
  let missing = 0;
  for (const p of catalog.products) {
    if (!fs.existsSync(path.join(publicDir, p.thumbnail.replace(/^\//, "")))) missing++;
  }
  if (missing > 0) throw new Error(`Missing ${missing} local product WebP thumbnails`);
  console.log(
    `[OK] WebP image check: ${allImgFiles.length} local .webp files (0 non-WebP), ${catalog.products.length} product thumbnails verified.`
  );
}

async function waitForHttp(url, timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry
    }
    await sleep(300);
  }
  throw new Error(`Timeout waiting for ${url}`);
}

async function createCdpClient(wsUrl) {
  const ws = new WebSocket(wsUrl);
  await new Promise((resolve, reject) => {
    ws.onopen = resolve;
    ws.onerror = reject;
  });

  let nextId = 1;
  const pending = new Map();
  ws.onmessage = (evt) => {
    const msg = JSON.parse(String(evt.data));
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(msg.error.message || JSON.stringify(msg.error)));
      else resolve(msg.result);
    }
  };

  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const id = nextId++;
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });

  const evalJs = async (expression) => {
    const res = await send("Runtime.evaluate", {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (res.exceptionDetails) {
      throw new Error(`Browser JS error: ${res.exceptionDetails.text}`);
    }
    return res.result?.value;
  };

  const waitFor = async (predicateExpr, timeoutMs = 15000) => {
    const start = Date.now();
    while (Date.now() - start < timeoutMs) {
      const val = await evalJs(`Boolean(${predicateExpr})`);
      if (val) return true;
      await sleep(250);
    }
    throw new Error(`Timeout waiting for condition: ${predicateExpr}`);
  };

  const navigate = async (url) => {
    await send("Page.navigate", { url });
    await waitFor(`document.readyState === "complete"`);
    await sleep(450);
  };

  return { send, evalJs, waitFor, navigate, close: () => ws.close() };
}

async function main() {
  assertImagesAreWebp();

  const nextBin = path.join(process.cwd(), "node_modules", "next", "dist", "bin", "next");
  const server = spawn(process.execPath, [nextBin, "start", "-p", String(PORT)], {
    cwd: process.cwd(),
    stdio: ["ignore", "pipe", "pipe"],
  });

  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "zoomstore-chrome-"));
  let chrome = null;
  let cdp = null;

  try {
    await waitForHttp(`${BASE_URL}/`);

    const routes = [
      "/",
      "/products",
      "/products/883605",
      "/products/970495",
      "/videos",
      "/studio",
      "/cart",
      "/checkout",
      "/orders",
      "/delivery",
      "/about",
      "/wishlist",
    ];
    for (const r of routes) {
      const res = await fetch(`${BASE_URL}${r}`);
      if (res.status !== 200) throw new Error(`Route ${r} returned HTTP ${res.status}`);
    }
    console.log(`[OK] HTTP 200 verified across all ${routes.length} routes.`);

    chrome = spawn(
      CHROME_PATH,
      [
        `--remote-debugging-port=${CDP_PORT}`,
        `--user-data-dir=${userDataDir}`,
        "--headless=new",
        "--disable-gpu",
        "--no-first-run",
        "--no-default-browser-check",
        "--window-size=1240,900",
        "about:blank",
      ],
      { stdio: "ignore" }
    );

    await waitForHttp(`http://127.0.0.1:${CDP_PORT}/json/version`, 20000);
    const targets = await (await fetch(`http://127.0.0.1:${CDP_PORT}/json/list`)).json();
    const pageTarget = targets.find((t) => t.type === "page");
    if (!pageTarget?.webSocketDebuggerUrl) throw new Error("No Chrome page target found");

    cdp = await createCdpClient(pageTarget.webSocketDebuggerUrl);
    await cdp.send("Page.enable");
    await cdp.send("Runtime.enable");

    // 1. Desktop 1240px header spacing, sticky scroll, and zero broken images
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 1240,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await cdp.navigate(`${BASE_URL}/`);
    await cdp.waitFor(`document.querySelector(".zm-brand") && document.querySelector(".zm-nav")`);

    const desktopMetrics = await cdp.evalJs(`(() => {
      const brand = document.querySelector(".zm-brand")?.getBoundingClientRect();
      const nav = document.querySelector(".zm-nav")?.getBoundingClientRect();
      const actions = document.querySelector(".zm-nav-actions")?.getBoundingClientRect();
      const brokenImgs = Array.from(document.querySelectorAll("img")).filter((i) => i.complete && i.naturalWidth === 0).length;
      return {
        brandToNavGap: brand && nav ? Math.round(nav.left - brand.right) : -1,
        navToActionsGap: nav && actions ? Math.round(actions.left - nav.right) : -1,
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        brokenImgs,
      };
    })()`);
    if (desktopMetrics.brandToNavGap < 8 || desktopMetrics.navToActionsGap < 8 || desktopMetrics.overflow > 2 || desktopMetrics.brokenImgs > 0) {
      throw new Error(`Desktop 1240px failed: ${JSON.stringify(desktopMetrics)}`);
    }

    const desktopSticky = await cdp.evalJs(`(async () => {
      window.scrollTo(0, 1400);
      await new Promise((r) => setTimeout(r, 250));
      const wrap = document.querySelector(".zm-header-wrap")?.getBoundingClientRect();
      const shell = document.querySelector(".zm-header-shell");
      return {
        scrollY: Math.round(window.scrollY),
        headerTop: wrap ? Math.round(wrap.top) : -999,
        scrolledAttr: shell?.getAttribute("data-scrolled"),
      };
    })()`);
    if (desktopSticky.scrollY < 700 || desktopSticky.headerTop < -2 || desktopSticky.headerTop > 20 || desktopSticky.scrolledAttr !== "true") {
      throw new Error(`Desktop sticky header failed: ${JSON.stringify(desktopSticky)}`);
    }
    console.log(
      `[OK] Desktop 1240px verified: brand->nav ${desktopMetrics.brandToNavGap}px, nav->actions ${desktopMetrics.navToActionsGap}px, sticky headerTop=${desktopSticky.headerTop}px at scrollY=${desktopSticky.scrollY}px, overflow 0px, broken images 0.`
    );

    // 2. Mobile 360px & 375px: zero overflow, zero clipped card elements on / and /products, sticky scroll
    for (const mw of [360, 375]) {
      await cdp.send("Emulation.setDeviceMetricsOverride", {
        width: mw,
        height: 812,
        deviceScaleFactor: 2,
        mobile: true,
      });
      for (const checkPath of ["/", "/products"]) {
        await cdp.navigate(`${BASE_URL}${checkPath}`);
        const mobileAudit = await cdp.evalJs(`(() => {
          const brokenImgs = Array.from(document.querySelectorAll("img")).filter((i) => i.complete && i.naturalWidth === 0).length;
          const clipped = [];
          document.querySelectorAll(".zm-product-card").forEach((card) => {
            const cr = card.getBoundingClientRect();
            if (cr.width === 0) return;
            card.querySelectorAll("button, .zm-card-price, a").forEach((el) => {
              const er = el.getBoundingClientRect();
              if (er.width > 0 && (er.right > cr.right + 1 || er.left < cr.left - 1)) {
                clipped.push({ text: (el.textContent || "").trim().slice(0, 28), elRight: Math.round(er.right), cardRight: Math.round(cr.right) });
              }
            });
          });
          return {
            overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
            brokenImgs,
            clippedCount: clipped.length,
            sample: clipped.slice(0, 3),
          };
        })()`);
        if (mobileAudit.overflow > 2 || mobileAudit.brokenImgs > 0 || mobileAudit.clippedCount > 0) {
          throw new Error(`Mobile ${mw}px on ${checkPath} failed: ${JSON.stringify(mobileAudit)}`);
        }
      }
    }

    await cdp.navigate(`${BASE_URL}/`);
    const mobileSticky = await cdp.evalJs(`(async () => {
      window.scrollTo(0, 1100);
      await new Promise((r) => setTimeout(r, 250));
      const wrap = document.querySelector(".zm-header-wrap")?.getBoundingClientRect();
      return { scrollY: Math.round(window.scrollY), headerTop: wrap ? Math.round(wrap.top) : -999 };
    })()`);
    if (mobileSticky.scrollY < 500 || mobileSticky.headerTop < -2 || mobileSticky.headerTop > 20) {
      throw new Error(`Mobile sticky header failed: ${JSON.stringify(mobileSticky)}`);
    }
    console.log(
      `[OK] Mobile 360px & 375px (/ and /products) verified: overflow 0px, clipped card elements 0, sticky headerTop=${mobileSticky.headerTop}px at scrollY=${mobileSticky.scrollY}px.`
    );

    // 3. Menu-to-menu switching on desktop
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 1240,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await cdp.navigate(`${BASE_URL}/products?brand=DJI`);
    await cdp.waitFor(`document.body.innerText.toLowerCase().includes("44 бүтээгдэхүүн")`);

    await cdp.evalJs(`(() => {
      const link = Array.from(document.querySelectorAll("header a")).find((a) => a.getAttribute("href") === "/products?brand=BENRO");
      if (link) link.click();
    })()`);
    await cdp.waitFor(`window.location.search.includes("brand=BENRO") && document.body.innerText.includes("BENRO")`);
    console.log("[OK] Menu-to-menu switching verified: DJI (44) -> BENRO partner page.");

    // 4. Full E2E Test Order: #883605 (120,000₮) -> Add to Cart -> Checkout (UB City +10,000₮) -> Receipt (130,000₮)
    await cdp.navigate(`${BASE_URL}/products/883605`);
    await cdp.waitFor(`document.body.innerText.includes("DJI Osmo Pocket 4")`);

    await cdp.evalJs(`(() => {
      const btn = Array.from(document.querySelectorAll("button")).find((b) => b.textContent?.includes("Сагсанд нэмэх"));
      if (!btn) throw new Error("Add to cart button not found");
      btn.click();
    })()`);
    await cdp.waitFor(`document.body.innerText.includes("Захиалга өгөх")`);

    await cdp.navigate(`${BASE_URL}/checkout`);
    await cdp.waitFor(`document.querySelector("#zm-name") && document.body.innerText.includes("130,000₮")`);

    await cdp.evalJs(`(() => {
      const setNative = (sel, val) => {
        const el = document.querySelector(sel);
        const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set;
        setter.call(el, val);
        el.dispatchEvent(new Event("input", { bubbles: true }));
      };
      setNative("#zm-name", "Тест Захиалагч");
      setNative("#zm-phone", "77179922");
      setNative("#zm-email", "test@zoomstore.mn");
      setNative("#zm-address", "БГД 24-р хороо, Нарны гүүрний баруун урд 4б байр");
    })()`);

    await sleep(250);
    await cdp.evalJs(`(() => {
      const btn = document.querySelector('button[type="submit"]');
      if (!btn) throw new Error("Submit button not found");
      btn.click();
    })()`);

    await cdp.waitFor(`window.location.pathname === "/orders" && window.location.search.includes("new=ZM-")`);
    await cdp.waitFor(
      `document.body.innerText.includes("ЗАХИАЛГЫН БАРИМТ") && document.body.innerText.includes("130,000₮") && document.body.innerText.includes("DJI Osmo Pocket 4")`
    );

    const receiptSummary = await cdp.evalJs(`(() => {
      const params = new URLSearchParams(window.location.search);
      return {
        orderNumber: params.get("new"),
        hasTotal: document.body.innerText.includes("130,000₮"),
        hasFee: document.body.innerText.includes("10,000₮"),
        hasProduct: document.body.innerText.includes("DJI Osmo Pocket 4"),
      };
    })()`);
    console.log(`[OK] E2E Test Order cart -> checkout -> receipt PASSED: ${JSON.stringify(receiptSummary)}`);
  } finally {
    try {
      cdp?.close();
    } catch {
      // ignore
    }
    try {
      chrome?.kill();
    } catch {
      // ignore
    }
    try {
      server?.kill();
    } catch {
      // ignore
    }
    await sleep(400);
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
    } catch {
      // Windows Chrome lock cleanup
    }
  }
}

main().catch((err) => {
  console.error("[FAIL]", err);
  process.exit(1);
});
