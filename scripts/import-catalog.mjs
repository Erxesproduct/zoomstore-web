import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import sharp from "sharp";

const SHOP_URL = "https://zoomstore.mn";
const API_BASE = "https://api.zochil.io/v3";
const SHOP_ID = 16682;

const HERO_SOURCE =
  "C:\\Users\\PC\\.t3\\userdata\\attachments\\9f493156-2215-4519-bce8-4d2b314ed1e2-1c8914c7-28b9-4148-85ee-779f0cc74093.png";

const ROOT = process.cwd();
const DATA_DIR = path.join(ROOT, "src", "data");
const IMG_DIR = path.join(ROOT, "public", "images");
const PROD_IMG_DIR = path.join(IMG_DIR, "products");
const BRAND_IMG_DIR = path.join(IMG_DIR, "brands");
const CAT_IMG_DIR = path.join(IMG_DIR, "categories");
const MEDIA_IMG_DIR = path.join(IMG_DIR, "media");
const SCENE_IMG_DIR = path.join(IMG_DIR, "scenes");

for (const dir of [DATA_DIR, IMG_DIR, PROD_IMG_DIR, BRAND_IMG_DIR, CAT_IMG_DIR, MEDIA_IMG_DIR, SCENE_IMG_DIR]) {
  fs.mkdirSync(dir, { recursive: true });
}

function cleanText(value) {
  if (!value || typeof value !== "string") return "";
  return value.replace(/\r\n/g, "\n").replace(/\u00a0/g, " ").replace(/\u2028/g, "\n").trim();
}

function stripHtml(html) {
  if (!html || typeof html !== "string") return "";
  return html
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|li|h1|h2|h3|h4|div|tr)>/gi, "\n")
    .replace(/<li[^>]*>/gi, "• ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/[ \t]{2,}/g, " ")
    .trim();
}

function extractNextProps(html) {
  const match = html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
  if (!match) throw new Error("Could not find __NEXT_DATA__ script");
  return JSON.parse(match[1])?.props?.pageProps || {};
}

async function fetchHtml(url) {
  const res = await fetch(url, {
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      Accept: "text/html,application/xhtml+xml",
    },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return await res.text();
}

async function fetchJson(url) {
  const res = await fetch(url, {
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      Accept: "application/json",
    },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return await res.json();
}

function parseJsonSafe(str, fallback = []) {
  if (!str) return fallback;
  if (typeof str !== "string") return str;
  try {
    return JSON.parse(str);
  } catch {
    return fallback;
  }
}

function hashUrl(url) {
  return crypto.createHash("sha1").update(url).digest("hex").slice(0, 14);
}

const convertedUrlMap = new Map();

async function downloadToWebp(url, destDir, publicPrefix, maxDim = 900, quality = 82) {
  if (!url || typeof url !== "string" || !url.startsWith("http")) return null;
  const key = `${publicPrefix}:${url}:${maxDim}`;
  if (convertedUrlMap.has(key)) return convertedUrlMap.get(key);

  const fileName = `${hashUrl(url)}.webp`;
  const absPath = path.join(destDir, fileName);
  const publicPath = `${publicPrefix}/${fileName}`;

  if (fs.existsSync(absPath) && fs.statSync(absPath).size > 200) {
    convertedUrlMap.set(key, publicPath);
    return publicPath;
  }

  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0", Accept: "image/*,*/*;q=0.8" },
    });
    if (!res.ok) return null;
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 100) return null;
    await sharp(buf)
      .rotate()
      .resize(maxDim, maxDim, { fit: "inside", withoutEnlargement: true })
      .webp({ quality, effort: 4 })
      .toFile(absPath);
    convertedUrlMap.set(key, publicPath);
    return publicPath;
  } catch {
    return null;
  }
}

async function runPool(items, concurrency, worker) {
  const results = new Array(items.length);
  let cursor = 0;
  async function next() {
    while (cursor < items.length) {
      const idx = cursor++;
      results[idx] = await worker(items[idx], idx);
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, () => next()));
  return results;
}

function extractImages(raw) {
  const urls = [];
  const parsed = parseJsonSafe(raw.images, []);
  if (Array.isArray(parsed)) {
    for (const entry of parsed) {
      if (typeof entry === "string" && entry.startsWith("http")) urls.push(entry);
      else if (entry?.url && typeof entry.url === "string" && entry.url.startsWith("http")) {
        urls.push(entry.url);
      }
    }
  }
  if (raw.thumbnail && typeof raw.thumbnail === "string" && raw.thumbnail.startsWith("http") && !urls.includes(raw.thumbnail)) {
    urls.unshift(raw.thumbnail);
  }
  if (raw.image && typeof raw.image === "string" && raw.image.startsWith("http") && !urls.includes(raw.image)) {
    urls.unshift(raw.image);
  }
  return Array.from(new Set(urls));
}

function extractYouTubeId(url) {
  if (!url || typeof url !== "string") return null;
  const m =
    url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/|youtube\.com\/embed\/)([A-Za-z0-9_-]{6,})/) ||
    null;
  return m ? m[1] : null;
}

function detectWorldsAndPurposes(catIds, name, desc, brandName) {
  const hay = `${name} ${desc} ${brandName}`.toLowerCase();
  const worlds = new Set();
  const purposes = new Set();

  // Worlds: drone | camera | filmmaking | studio
  if (
    catIds.includes(228084) ||
    catIds.includes(228061) ||
    catIds.includes(136633) ||
    /mavic|mini 4|mini 3|air 3|avata|neo|дрон|drone|propeller|сэнс|fly more|matrice|inspire/i.test(hay)
  ) {
    worlds.add("drone");
    purposes.add("aerial");
    purposes.add("travel");
  }

  if (
    catIds.includes(228083) ||
    catIds.includes(228080) ||
    catIds.includes(265576) ||
    catIds.includes(265575) ||
    catIds.includes(119777) ||
    /osmo pocket|osmo action|osmo 360|osmo nano|action 4|action 5|pocket 3|pocket 4|камер|дуран|lens|sd card|microsd|санах ой|peak design|tenba|rolanpro/i.test(hay)
  ) {
    worlds.add("camera");
  }

  if (
    catIds.includes(228079) ||
    catIds.includes(228082) ||
    catIds.includes(228081) ||
    /ronin|rs 4|rs 3|rs4|rs3|gimbal|гимбал|osmo mobile|mic 2|mic mini|dji mic|микрофон|wireless mic|teleprompter|rig|цагариг|тогтворжуулагч/i.test(hay)
  ) {
    worlds.add("filmmaking");
  }

  if (
    catIds.includes(119775) ||
    catIds.includes(119779) ||
    /godox|benro|ulanzi|гэрэл|led|softbox|софтбокс|утаа|smoke|хөл|tripod|монопод|stand|студи|studio|flash|флаш|цацруулагч|background|дэвсгэр/i.test(hay)
  ) {
    worlds.add("studio");
  }

  // Purposes: travel | vlogging | filmmaking | aerial | action | studio | podcast
  if (/pocket|mini|neo|compact|аялал|цүнх|үүргэвч|tenba|peak design|starlink|romoss|rawpower|power|хайрцаг|кэйс|case|osmo mobile/i.test(hay)) {
    purposes.add("travel");
  }
  if (/pocket|osmo mobile|osmo nano|ulanzi|mic|vlog|микрофон|жижиг гэрэл|led|tripod|хөл/i.test(hay)) {
    purposes.add("vlogging");
  }
  if (/ronin|rs 4|rs 3|rs4|rs3|cinema|mavic|godox|mic|nd filter|шүүлтүүр|cage|rig|видео гэрэл|студи|benro/i.test(hay)) {
    purposes.add("filmmaking");
  }
  if (/action|avata|360|fpv|усны|waterproof|хамгаалалт|бэхэлгээ|mount|хүзүүвч|соронзон/i.test(hay)) {
    purposes.add("action");
  }
  if (catIds.includes(119775) || catIds.includes(119779) || /godox|benro|softbox|студи|флаш|led|tripod|хөл|утаа|smoke|гэрэл/i.test(hay)) {
    purposes.add("studio");
  }
  if (catIds.includes(228081) || /mic|микрофон|audio|дуу|бичлэг|interview|podcast|ярилцлага|led|гэрэл/i.test(hay)) {
    purposes.add("podcast");
  }

  if (worlds.size === 0) worlds.add("camera");
  if (purposes.size === 0) purposes.add("vlogging");

  return {
    worlds: Array.from(worlds),
    purposes: Array.from(purposes),
  };
}

async function main() {
  console.log("1. Converting official Zoom Store Hero image to local WebP...");
  if (!fs.existsSync(HERO_SOURCE)) {
    throw new Error(`Missing Zoom Store hero source image at ${HERO_SOURCE}`);
  }
  await sharp(HERO_SOURCE)
    .rotate()
    .resize(1920, 1200, { fit: "inside", withoutEnlargement: true })
    .webp({ quality: 86, effort: 5 })
    .toFile(path.join(SCENE_IMG_DIR, "hero-zoom.webp"));
  console.log("   Saved public/images/scenes/hero-zoom.webp");

  console.log("2. Fetching page 1 of zoomstore.mn/products...");
  const page1Html = await fetchHtml(`${SHOP_URL}/products?page=1`);
  const pp1 = extractNextProps(page1Html);

  const shop = pp1.shop || pp1.currentShop || {};
  const categoriesRaw = pp1.categories || [];
  const brandsRaw = pp1.brands || [];
  const bestsellerIds = (pp1.bestsellerIds || []).map((id) => Number(id));
  const totalCount = Number(pp1.totalCount || 107);
  const perPage = Number(pp1.products?.length || 24);
  const totalPages = Math.max(1, Math.ceil(totalCount / perPage));

  const productMap = new Map();
  for (const p of pp1.products || []) {
    if (p?.id) productMap.set(Number(p.id), p);
  }
  console.log(`   totalCount=${totalCount}, perPage=${perPage}, totalPages=${totalPages}, page1=${productMap.size}`);

  const pageNums = [];
  for (let p = 2; p <= totalPages; p++) pageNums.push(p);

  await runPool(pageNums, 4, async (page) => {
    const html = await fetchHtml(`${SHOP_URL}/products?page=${page}`);
    const pp = extractNextProps(html);
    for (const item of pp.products || []) {
      if (item?.id) productMap.set(Number(item.id), item);
    }
  });
  console.log(`   Collected ${productMap.size} unique products.`);

  console.log("3. Fetching individual product detail pages (descriptions, variants, exact stock)...");
  const rawList = Array.from(productMap.values());
  const detailMap = new Map();
  let detailDone = 0;

  await runPool(rawList, 8, async (item) => {
    const catId = item.category_id || (Array.isArray(item.category_ids) && item.category_ids[0]) || 228062;
    try {
      const html = await fetchHtml(`${SHOP_URL}/products/${catId}/${item.id}`);
      const pp = extractNextProps(html);
      if (pp.product) detailMap.set(Number(item.id), pp.product);
    } catch {
      // keep list record
    }
    detailDone++;
    if (detailDone % 30 === 0 || detailDone === rawList.length) {
      console.log(`   Fetched detail pages: ${detailDone}/${rawList.length}`);
    }
  });

  console.log("4. Fetching product videos, banners, posts, and /about...");
  const [videosRes, postsRes, bannersRes, aboutHtml] = await Promise.all([
    fetchJson(`${API_BASE}/storefront/product-videos/list/?shop_id=${SHOP_ID}`).catch(() => ({ data: [] })),
    fetchJson(`${API_BASE}/storefront/posts/${SHOP_ID}`).catch(() => ({ data: [] })),
    fetchJson(`${API_BASE}/storefront/banners/${SHOP_ID}`).catch(() => ({ data: [] })),
    fetchHtml(`${SHOP_URL}/about`).catch(() => ""),
  ]);

  let aboutData = {
    title: "Zoom Store — The Creator Universe",
    body:
      cleanText(shop.description) ||
      "DJI, BENRO брэндийн албан ёсны борлуулагч, Фото болон видео камер, дрон тэдгээрийн дагалдах хэрэгсэл, тоног төхөөрөмжийн худалдаа, гэрэл зургийн студи түрээсийн үйлчилгээ.",
    image: null,
  };
  if (aboutHtml) {
    try {
      const ad = extractNextProps(aboutHtml);
      if (ad?.page?.body) {
        aboutData = {
          title: cleanText(ad.page.name || aboutData.title),
          body: stripHtml(ad.page.body) || aboutData.body,
          image: ad.page.image || null,
        };
      }
    } catch {
      // keep default
    }
  }

  // Category parent mapping
  const childToParent = new Map();
  for (const cat of categoriesRaw) {
    for (const ch of cat.children || []) {
      childToParent.set(Number(ch.id), Number(cat.id));
    }
  }

  const brandNameById = new Map();
  for (const b of brandsRaw) {
    if (b?.id) brandNameById.set(Number(b.id), cleanText(b.name));
  }

  console.log("5. Normalizing products & downloading all images to local .webp...");
  const products = [];
  await runPool(rawList, 6, async (baseItem) => {
    const detail = detailMap.get(Number(baseItem.id)) || {};
    const merged = { ...baseItem, ...detail };

    const rawCatIds = new Set();
    if (merged.category_id) rawCatIds.add(Number(merged.category_id));
    if (Array.isArray(merged.category_ids)) {
      for (const cid of merged.category_ids) rawCatIds.add(Number(cid));
    }
    if (Array.isArray(merged.categories)) {
      for (const c of merged.categories) {
        if (c?.id) rawCatIds.add(Number(c.id));
      }
    }
    for (const cid of Array.from(rawCatIds)) {
      const parent = childToParent.get(cid);
      if (parent) rawCatIds.add(parent);
    }
    const categoryIds = Array.from(rawCatIds);
    const primaryCategoryId = Number(merged.category_id || categoryIds[0] || 228062);

    const name = cleanText(merged.name || "Zoom Store Product");
    const desc = stripHtml(merged.description || merged.short_description || "");

    const rawBrandId = merged.brand_id ? Number(merged.brand_id) : null;
    let brandName = (rawBrandId && brandNameById.get(rawBrandId)) || "";
    if (!brandName) {
      if (/\bbenro\b/i.test(`${name} ${desc}`)) brandName = "BENRO";
      else if (/\bdji\b/i.test(name) || categoryIds.includes(228062)) brandName = "DJI";
      else if (/\bgodox\b/i.test(name)) brandName = "GODOX";
      else if (/\bulanzi\b/i.test(name)) brandName = "Ulanzi";
      else if (/\bstartrc\b/i.test(name)) brandName = "STARTRC";
      else if (/\bpeak design\b/i.test(name)) brandName = "PEAK DESIGN";
      else if (/\btenba\b/i.test(name)) brandName = "TENBA";
      else if (/\bsamsung\b/i.test(name)) brandName = "Samsung";
      else if (/\bstarlink\b/i.test(name)) brandName = "STARLINK";
      else if (/\brolanpro\b/i.test(name)) brandName = "ROLANPRO";
      else if (/\bromoss\b/i.test(name)) brandName = "ROMOSS";
      else if (/\brawpower\b/i.test(name)) brandName = "RAWPOWER";
      else brandName = "Zoom Store";
    }

    const basePrice = Number(merged.price || 0);
    const salePrice = Number(merged.sale_price || 0);
    const hasValidSale = salePrice > 0 && salePrice < basePrice;
    const price = hasValidSale ? salePrice : basePrice;
    const compareAtPrice = hasValidSale ? basePrice : null;
    const discountPercent = hasValidSale ? Math.round(((basePrice - salePrice) / basePrice) * 100) : 0;

    // Variants
    const variantsRaw = parseJsonSafe(merged.variants, []);
    const variants = [];
    if (Array.isArray(variantsRaw) && variantsRaw.length > 0) {
      for (let i = 0; i < variantsRaw.length; i++) {
        const v = variantsRaw[i];
        const vStock = Number(v.stock ?? v.quantity ?? 0);
        const vPrice = Number(v.sale_price > 0 && v.sale_price < v.price ? v.sale_price : v.price || price);
        const vName = cleanText(v.name || v.option_value || v.title || `Сонголт ${i + 1}`);
        variants.push({
          id: String(v.id || `v-${i}`),
          name: vName,
          optionTitle: cleanText(v.option_name || "Сонголт"),
          price: vPrice,
          stock: vStock,
          inStock: vStock > 0,
        });
      }
    }

    const rawStock = Number(merged.stock ?? merged.quantity ?? 0);
    const variantStockTotal = variants.reduce((s, v) => s + Math.max(0, v.stock), 0);
    const stock = variants.length > 0 ? Math.max(rawStock, variantStockTotal) : rawStock;
    const inStock = stock > 0 && price > 0;

    // Images -> local WebP
    const rawImgs = extractImages(merged).slice(0, 8);
    const localImgs = [];
    for (const imgUrl of rawImgs) {
      const webp = await downloadToWebp(imgUrl, PROD_IMG_DIR, "/images/products", 900, 82);
      if (webp) localImgs.push(webp);
    }
    const thumbnail = localImgs[0] || "/images/scenes/hero-zoom.webp";
    const images = localImgs.length > 0 ? localImgs : [thumbnail];

    const { worlds, purposes } = detectWorldsAndPurposes(categoryIds, name, desc, brandName);
    const videoUrl = cleanText(merged.product_video_url || merged.video_url || "") || null;

    products.push({
      id: Number(merged.id),
      slug: cleanText(merged.slug || String(merged.id)),
      sku: cleanText(merged.code || merged.sku || `ZM-${merged.id}`),
      name,
      description: desc,
      price,
      compareAtPrice,
      discountPercent,
      inStock,
      stock,
      categoryIds,
      primaryCategoryId,
      brandId: rawBrandId,
      brandName,
      worlds,
      purposes,
      isBestseller: bestsellerIds.includes(Number(merged.id)),
      isFeatured: Boolean(merged.is_featured || bestsellerIds.includes(Number(merged.id))),
      thumbnail,
      images,
      variants,
      videoUrl,
      createdAt: merged.created_at || null,
    });
  });

  // Stable sort: in-stock bestsellers first, then newest
  products.sort((a, b) => {
    if (a.inStock !== b.inStock) return a.inStock ? -1 : 1;
    if (a.isBestseller !== b.isBestseller) return a.isBestseller ? -1 : 1;
    return b.id - a.id;
  });

  // Categories with verified counts + WebP category image
  const categories = [];
  for (const cat of categoriesRaw) {
    const cid = Number(cat.id);
    const catProducts = products.filter((p) => p.categoryIds.includes(cid));
    let catImg = null;
    if (cat.image && typeof cat.image === "string" && cat.image.startsWith("http")) {
      catImg = await downloadToWebp(cat.image, CAT_IMG_DIR, "/images/categories", 700, 82);
    }
    if (!catImg && catProducts[0]) catImg = catProducts[0].thumbnail;

    const children = (cat.children || []).map((ch) => {
      const chId = Number(ch.id);
      return {
        id: chId,
        name: cleanText(ch.name),
        count: products.filter((p) => p.categoryIds.includes(chId)).length,
      };
    });

    categories.push({
      id: cid,
      name: cleanText(cat.name),
      image: catImg,
      count: catProducts.length,
      children,
    });
  }

  // Brands with verified counts + WebP logos
  const brands = [];
  for (const b of brandsRaw) {
    const bid = Number(b.id);
    const bName = cleanText(b.name);
    const count = products.filter((p) => p.brandId === bid || p.brandName.toLowerCase() === bName.toLowerCase()).length;
    let bImg = null;
    if (b.image && typeof b.image === "string" && b.image.startsWith("http")) {
      bImg = await downloadToWebp(b.image, BRAND_IMG_DIR, "/images/brands", 400, 82);
    }
    brands.push({ id: bid, name: bName, image: bImg, count });
  }
  // Check if BENRO appears in any product
  const benroCount = products.filter((p) => /\bbenro\b/i.test(`${p.name} ${p.description} ${p.brandName}`)).length;
  if (benroCount > 0 && !brands.some((b) => b.name.toUpperCase() === "BENRO")) {
    brands.push({ id: 9999, name: "BENRO", image: null, count: benroCount });
  }

  // Videos (all real product videos from Zochil API)
  const rawVideos = Array.isArray(videosRes?.data) ? videosRes.data : Array.isArray(videosRes) ? videosRes : [];
  const videos = [];
  for (const v of rawVideos) {
    const vUrl = cleanText(v.product_video_url || v.video_url || v.url || "");
    const ytId = extractYouTubeId(vUrl);
    const matchedProd = products.find((p) => p.id === Number(v.id));
    let thumb = matchedProd?.thumbnail || null;
    if (!thumb) {
      const vImgs = extractImages(v);
      if (vImgs[0]) {
        thumb = await downloadToWebp(vImgs[0], MEDIA_IMG_DIR, "/images/media", 800, 82);
      }
    }
    if (!thumb && ytId) {
      thumb = await downloadToWebp(`https://i.ytimg.com/vi/${ytId}/hqdefault.jpg`, MEDIA_IMG_DIR, "/images/media", 800, 82);
    }
    const catObj = categories.find((c) => c.id === Number(v.category_id));
    videos.push({
      id: Number(v.id),
      productId: matchedProd ? matchedProd.id : null,
      name: cleanText(v.name || matchedProd?.name || "Zoom Store Video"),
      categoryName: catObj?.name || (matchedProd?.brandName ? `${matchedProd.brandName}` : "Creator Gear"),
      price: matchedProd?.price || Number(v.price || 0),
      videoUrl: vUrl || null,
      youtubeId: ytId,
      thumbnail: thumb || "/images/scenes/hero-zoom.webp",
    });
  }

  // Banners -> local WebP
  const rawBanners = Array.isArray(bannersRes?.data) ? bannersRes.data : Array.isArray(bannersRes) ? bannersRes : [];
  const banners = [];
  for (const bn of rawBanners) {
    const bnImg = await downloadToWebp(bn.image, MEDIA_IMG_DIR, "/images/media", 1600, 84);
    if (bnImg) {
      banners.push({
        id: Number(bn.id),
        title: cleanText(bn.title || "Zoom Store"),
        image: bnImg,
        position: cleanText(bn.position || "home_top"),
        url: bn.url || null,
      });
    }
  }

  // Articles/Posts (if any exist)
  const rawPosts = Array.isArray(postsRes?.data) ? postsRes.data : Array.isArray(postsRes) ? postsRes : [];
  const articles = [];
  for (const post of rawPosts) {
    const pImg = post.image ? await downloadToWebp(post.image, MEDIA_IMG_DIR, "/images/media", 1000, 82) : null;
    const body = stripHtml(post.body || post.content || post.description || "");
    articles.push({
      id: Number(post.id),
      title: cleanText(post.title || post.name || "Zoom Store"),
      summary: cleanText(post.summary || body.slice(0, 180)),
      body,
      image: pImg,
      isFeatured: Boolean(post.is_featured),
      createdAt: post.created_at || null,
    });
  }

  // Shop logo -> local WebP
  const shopLogo = shop.logo ? await downloadToWebp(shop.logo, MEDIA_IMG_DIR, "/images/media", 400, 85) : null;
  if (aboutData.image && aboutData.image.startsWith("http")) {
    aboutData.image = await downloadToWebp(aboutData.image, MEDIA_IMG_DIR, "/images/media", 1200, 84);
  }

  const catalog = {
    importedAt: new Date().toISOString(),
    source: SHOP_URL,
    shopId: SHOP_ID,
    shop: {
      name: cleanText(shop.name || "Zoom Store"),
      logo: shopLogo,
      description: cleanText(shop.description || ""),
      phone: cleanText(shop.phone || "77179922"),
      email: cleanText(shop.email || "zoomstore.mn@gmail.com"),
      address: cleanText(shop.address || "БГД, 24-р хороо, Нарны гүүрний баруун урд 4б байр."),
      facebookUrl: cleanText(shop.facebook_url || "https://www.facebook.com/zoomstore.mn"),
      instagramUrl: cleanText(shop.instagram_url || "https://www.instagram.com/zoomstore.mn"),
      deliveryRule: cleanText(shop.delivery_rule || ""),
      paymentRule: cleanText(shop.payment_rule || ""),
      termsOfService: cleanText(shop.terms_of_service || ""),
    },
    about: aboutData,
    stats: {
      totalProducts: products.length,
      inStockProducts: products.filter((p) => p.inStock).length,
      saleProducts: products.filter((p) => p.discountPercent > 0).length,
      djiCount: products.filter((p) => p.brandName.toUpperCase() === "DJI" || p.categoryIds.includes(228062)).length,
      benroCount,
      droneWorldCount: products.filter((p) => p.worlds.includes("drone")).length,
      cameraWorldCount: products.filter((p) => p.worlds.includes("camera")).length,
      filmmakingWorldCount: products.filter((p) => p.worlds.includes("filmmaking")).length,
      studioWorldCount: products.filter((p) => p.worlds.includes("studio")).length,
      totalCategories: categories.length,
      totalBrands: brands.length,
      totalVideos: videos.length,
      totalArticles: articles.length,
    },
    bestsellerIds,
    banners,
    categories,
    brands,
    videos,
    articles,
    products,
  };

  fs.writeFileSync(path.join(DATA_DIR, "catalog.json"), JSON.stringify(catalog, null, 2), "utf8");
  console.log("DONE! Catalog stats:", JSON.stringify(catalog.stats, null, 2));
}

main().catch((err) => {
  console.error("Import failed:", err);
  process.exit(1);
});
