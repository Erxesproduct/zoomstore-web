import Link from "next/link";
import {
  ArrowRight,
  Camera,
  Facebook,
  Instagram,
  MapPin,
  Phone,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { CATALOG, CATEGORY_IDS, getProductById } from "@/lib/catalog";
import { STORE_CONFIG, formatMnt } from "@/lib/store-config";
import type { Product } from "@/lib/types";
import { FeaturedEditorial } from "@/components/FeaturedEditorial";
import { HorizontalProductRail } from "@/components/HorizontalProductRail";
import { VideoWall } from "@/components/VideoWall";
import { CreatorBentoFinder } from "@/components/CreatorBentoFinder";

function requireProduct(id: number, fallbackIdx: number): Product {
  return getProductById(id) || CATALOG.products[fallbackIdx] || CATALOG.products[0];
}

export default function HomePage() {
  // 1. Featured Editorial Flagship Hardware (100% real in-stock flagship gear — NOT cases/accessories)
  const leadGear = requireProduct(970495, 0); // DJI RS 4 PRO COMBO (3,500,000₮)
  const wideGear = requireProduct(970513, 1); // DJI Osmo 360II Adventure Combo (2,700,000₮)
  const pairLeft = requireProduct(970488, 2); // DJI RS 4 MINI COMBO (1,300,000₮)
  const pairRight = requireProduct(980444, 3); // DJI MIC MINI 2 FOR CAMERA (390,000₮)

  // 2. Camera & Creator Photo Story items (real Osmo cameras + creator accessories with accurate roles)
  const storyMacroProduct = requireProduct(731916, 4); // DJI Osmo 360 (2,180,000₮)
  const cameraStoryItems: { product: Product; badge: string }[] = [
    { product: requireProduct(731916, 4), badge: "360° КАМЕР" },
    { product: requireProduct(883599, 5), badge: "КАМЕРЫН LED ГЭРЭЛ" },
    { product: requireProduct(980443, 6), badge: "УТАСГҮЙ МИКРОФОН" },
    { product: requireProduct(731914, 7), badge: "МИНИ КАМЕР" },
  ];

  // 3. Drone Experience — STRICTLY SEPARATING actual DJI Drones / FPV Hardware from Drone Cases & Accessories
  const actualDroneHardware: { product: Product; badge: string }[] = [
    { product: requireProduct(624261, 0), badge: "FPV ШИЛ · БЭЛЭН" }, // DJI Goggles 3
    { product: requireProduct(731948, 1), badge: "FPV УДИРДЛАГА · БЭЛЭН" }, // DJI FPV Remote Controller 3
    { product: requireProduct(669534, 2), badge: "DJI ДРОН" }, // DJI Mavic 4 Pro
    { product: requireProduct(607493, 3), badge: "DJI ДРОН" }, // DJI Air 3s Fly More Combo
    { product: requireProduct(731883, 4), badge: "DJI ДРОН" }, // DJI Mini 5 Pro
  ];

  const droneAccessories: { product: Product; badge: string }[] = [
    { product: requireProduct(799803, 0), badge: "ДРОНЫ КЭЙС" }, // DJI Mini 5 Pro Hard case
    { product: requireProduct(628275, 1), badge: "ДРОНЫ КЭЙС" }, // DJI Mini 4 Pro case
    { product: requireProduct(585812, 2), badge: "ХАМГААЛАЛТ" }, // DJI Avata 2 body guard
    { product: requireProduct(585800, 3), badge: "ДРОНЫ КЭЙС" }, // DJI Neo Fly More case
  ];

  // 4. Real Studio Equipment for Warm Studio Rental Section
  const realStudioEquipment = [
    requireProduct(328516, 0), // GODOX DP400III
    requireProduct(328542, 1), // GODOX QR-P70
    requireProduct(916225, 2), // 100W smoke machine
  ];

  return (
    <>
      {/* ================================================================
          CHAPTER 01 — PURE CAMPAIGN HERO (Zero Clutter, Maximum Negative Space)
         ================================================================ */}
      <section className="zm-hero">
        <div className="zm-hero-bg">
          <img
            src="/images/scenes/hero-zoom.webp"
            alt="Zoom Store Futuristic Creator Studio — Drone, Cinema Camera on Gimbal, LED Light, and Tripod"
            fetchPriority="high"
          />
        </div>
        <div className="zm-hero-scrim" />
        <div className="zm-spotlight" aria-hidden="true" />

        <div className="zm-container" style={{ position: "relative", zIndex: 3 }}>
          <div className="zm-hero-content">
            <h1 className="zm-hero-h1">
              CAPTURE WHAT
              <br />
              <span>OTHERS CAN&apos;T.</span>
            </h1>

            <p
              style={{
                margin: "22px 0 0",
                fontSize: 16.5,
                lineHeight: 1.72,
                color: "rgba(245, 247, 250, 0.84)",
                maxWidth: 440,
              }}
            >
              {STORE_CONFIG.heroSublineMn}
            </p>

            <div style={{ marginTop: 34 }}>
              <Link href="/products" className="zm-btn zm-btn-cyan">
                ТӨХӨӨРӨМЖҮҮД ҮЗЭХ <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          CHAPTER 02 — FULL-WIDTH CINEMATIC VISUAL BREAK
         ================================================================ */}
      <section className="zm-visual-break" aria-label="The World Is Your Frame">
        <img
          src="/images/scenes/aerial-frame.webp"
          alt="Aerial twilight mountain landscape with hovering cinema drone"
          loading="lazy"
          className="zm-visual-break-img"
        />
        <div className="zm-visual-break-scrim" />
        <div className="zm-container" style={{ position: "relative", zIndex: 2, paddingBottom: 68, paddingTop: 68 }}>
          <div style={{ maxWidth: 680 }}>
            <div className="zm-eyebrow" style={{ color: "var(--cyan-soft)" }}>
              CREATOR CULTURE · CINEMA &amp; AERIAL SHOWROOM
            </div>
            <h2
              className="zm-display"
              style={{
                margin: "12px 0 0",
                fontSize: "clamp(38px, 6vw, 76px)",
                fontWeight: 700,
                lineHeight: 0.98,
                letterSpacing: "-0.035em",
                color: "#ffffff",
              }}
            >
              THE WORLD IS
              <br />
              YOUR FRAME.
            </h2>
          </div>
        </div>
      </section>

      {/* ================================================================
          CHAPTER 03 — FEATURED EQUIPMENT: ASYMMETRIC EDITORIAL SPREAD
         ================================================================ */}
      <FeaturedEditorial
        lead={{
          product: leadGear,
          roleLabel: "FLAGSHIP CINEMA GIMBAL",
          editorialNote:
            "Мэргэжлийн кино камерт зориулсан өндөр даацын тогтворжуулагч — нарийвчлалтай фокус, жигд хөдөлгөөний стандарт.",
        }}
        wide={{
          product: wideGear,
          roleLabel: "360° ACTION CAMERA",
          editorialNote: "Бүх өнцгийг нэг дор буулгах DJI Osmo 360II Adventure бүрдэл.",
        }}
        pair={[
          {
            product: pairLeft,
            roleLabel: "COMPACT GIMBAL",
            editorialNote: "Хөнгөн, хурдан угсрагдах бүтээгчийн гимбал.",
          },
          {
            product: pairRight,
            roleLabel: "WIRELESS AUDIO",
            editorialNote: "Камерт шууд холбогдох цэвэр дуу бичлэгийн систем.",
          },
        ]}
      />

      {/* ================================================================
          CHAPTER 04 — CAMERA & CREATOR: FULL-BLEED PHOTO STORY
         ================================================================ */}
      <section
        className="zm-section"
        style={{
          background: "linear-gradient(180deg, #0d1520 0%, #111b29 100%)",
          color: "#ffffff",
        }}
      >
        <div className="zm-container">
          <div className="zm-photo-story-grid">
            {/* Large Behind-the-Scenes Creator Photograph + Floating Real Macro Product */}
            <div>
              <div className="zm-story-frame">
                <img
                  src="/images/scenes/creator-bts.webp"
                  alt="Behind the scenes filmmaker shooting in moody architectural atrium"
                  loading="lazy"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(to top, rgba(4,10,20,0.65) 0%, transparent 45%)",
                  }}
                />
                <Link href={`/products/${storyMacroProduct.id}`} className="zm-story-floating-macro">
                  <div style={{ width: 64, height: 64, borderRadius: 12, background: "#ffffff", padding: 5, flexShrink: 0 }}>
                    <img
                      src={storyMacroProduct.thumbnail}
                      alt={storyMacroProduct.name}
                      loading="lazy"
                      style={{ width: "100%", height: "100%", objectFit: "contain" }}
                    />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.1em", color: "var(--cyan-soft)" }}>
                      IN FRAME · 360° КАМЕР
                    </div>
                    <div style={{ fontSize: 13.5, fontWeight: 700, marginTop: 2 }}>{storyMacroProduct.name}</div>
                    <div style={{ fontSize: 13, fontWeight: 800, color: "var(--amber-soft)", marginTop: 2 }}>
                      {formatMnt(storyMacroProduct.price)}
                    </div>
                  </div>
                </Link>
              </div>
            </div>

            {/* Right Editorial Narrative + Curated Compact Camera Collection */}
            <div>
              <div className="zm-eyebrow">PHOTO STORY · CAMERA &amp; CREATOR</div>
              <h2 className="zm-section-title" style={{ color: "#ffffff" }}>
                EVERY FRAME TELLS A STORY.
              </h2>
              <p style={{ marginTop: 14, fontSize: 15, color: "var(--silver)", lineHeight: 1.72 }}>
                Гудамжны баримтат зураг авалтаас эхлээд мэргэжлийн арилжааны бичлэг хүртэл — гарт эвтэйхэн камер,
                утасгүй микрофон болон зөөврийн гэрлүүд таны санааг тасалдалгүй буулгана.
              </p>

              <div style={{ display: "grid", gap: 10, marginTop: 24 }}>
                {cameraStoryItems.map(({ product, badge }) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.id}`}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 14,
                      padding: 12,
                      borderRadius: 16,
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid var(--border-dark)",
                    }}
                  >
                    <div style={{ width: 60, height: 60, borderRadius: 12, background: "#ffffff", padding: 5, flexShrink: 0 }}>
                      <img src={product.thumbnail} alt={product.name} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                        <span style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.1em", color: "var(--cyan-soft)" }}>
                          {badge}
                        </span>
                        <span style={{ fontSize: 10.5, color: product.inStock ? "#86efac" : "#fca5a5" }}>
                          {product.inStock ? "Бэлэн" : "Захиалгаар"}
                        </span>
                      </div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: "#ffffff", marginTop: 2 }}>{product.name}</div>
                    </div>
                    <strong style={{ fontSize: 14, color: "var(--amber-soft)", whiteSpace: "nowrap" }}>
                      {formatMnt(product.price)}
                    </strong>
                  </Link>
                ))}
              </div>

              <div style={{ marginTop: 24 }}>
                <Link href="/products?world=camera" className="zm-btn zm-btn-cyan">
                  Камер &amp; бүтээгчийн хэрэгсэл үзэх <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          CHAPTER 05 — DRONE EXPERIENCE (Strict Hardware vs Accessories Separation)
         ================================================================ */}
      <section className="zm-section" style={{ background: "var(--navy)", color: "#ffffff" }}>
        <div className="zm-container">
          {/* Panoramic Aerial Visual Header */}
          <div className="zm-drone-panorama">
            <img
              src="/images/scenes/aerial-frame.webp"
              alt="DJI Aerial Cinematography Panorama"
              loading="lazy"
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 35%" }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(to top, rgba(4,10,20,0.92) 0%, rgba(4,10,20,0.34) 55%, rgba(4,10,20,0.2) 100%)",
              }}
            />
            <div style={{ position: "relative", zIndex: 2, width: "100%", display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 20, flexWrap: "wrap" }}>
              <div style={{ maxWidth: 560 }}>
                <div className="zm-eyebrow">DRONE &amp; AERIAL EXPERIENCE</div>
                <h2 className="zm-section-title" style={{ color: "#ffffff" }}>
                  SEE THE WORLD DIFFERENTLY.
                </h2>
              </div>
              <Link href={`/products?category=${CATEGORY_IDS.DJI_DRONE}`} className="zm-btn zm-btn-glass zm-btn-sm">
                DJI Дрон ангилал <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          {/* Accurate Split: Actual Drones & FPV Systems vs. Drone Cases & Accessories */}
          <div className="zm-drone-split">
            {/* Column A: Actual DJI Drones & FPV Flight Systems */}
            <div
              style={{
                padding: 24,
                borderRadius: 24,
                background: "rgba(255,255,255,0.04)",
                border: "1px solid var(--border-cyan)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 18 }}>
                <div>
                  <div className="zm-eyebrow">ACTUAL FLIGHT HARDWARE</div>
                  <h3 className="zm-display" style={{ margin: "4px 0 0", fontSize: 22 }}>
                    DJI Дрон &amp; FPV Систем
                  </h3>
                </div>
                <span style={{ fontSize: 12, color: "var(--silver)" }}>Албан ёсны DJI</span>
              </div>

              <div style={{ display: "grid", gap: 12 }}>
                {actualDroneHardware.map(({ product, badge }) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.id}`}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 14,
                      padding: 12,
                      borderRadius: 16,
                      background: "rgba(7, 17, 31, 0.72)",
                      border: "1px solid var(--border-dark)",
                    }}
                  >
                    <div style={{ width: 72, height: 72, borderRadius: 12, background: "#ffffff", padding: 6, flexShrink: 0 }}>
                      <img src={product.thumbnail} alt={product.name} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <span
                        className="zm-pill"
                        style={{
                          background: product.inStock ? "rgba(58,169,255,0.18)" : "rgba(255,255,255,0.08)",
                          color: product.inStock ? "var(--cyan-soft)" : "var(--silver)",
                          fontSize: 10,
                          padding: "3px 8px",
                        }}
                      >
                        {badge} {!product.inStock ? "· ДУУССАН / ЗАХИАЛГААР" : ""}
                      </span>
                      <div style={{ fontSize: 15, fontWeight: 700, color: "#ffffff", marginTop: 5 }}>{product.name}</div>
                    </div>
                    <strong style={{ fontSize: 15, fontWeight: 800, color: "#ffffff", whiteSpace: "nowrap" }}>
                      {formatMnt(product.price)}
                    </strong>
                  </Link>
                ))}
              </div>
            </div>

            {/* Column B: Clearly Labeled Drone Cases, Guards & Accessories */}
            <div
              style={{
                padding: 24,
                borderRadius: 24,
                background: "rgba(255,255,255,0.03)",
                border: "1px solid var(--border-dark)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 18 }}>
                <div>
                  <div className="zm-eyebrow" style={{ color: "var(--amber-soft)" }}>
                    CASES · PROTECTION · ACCESSORIES
                  </div>
                  <h3 className="zm-display" style={{ margin: "4px 0 0", fontSize: 22 }}>
                    Дроны кэйс ба дагалдах
                  </h3>
                </div>
                <Link href={`/products?category=${CATEGORY_IDS.DJI_ACCESSORIES}`} style={{ fontSize: 12.5, fontWeight: 700, color: "var(--cyan-soft)" }}>
                  Бүгд →
                </Link>
              </div>

              <div style={{ display: "grid", gap: 12 }}>
                {droneAccessories.map(({ product, badge }) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.id}`}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      padding: 11,
                      borderRadius: 14,
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid var(--border-dark)",
                    }}
                  >
                    <div style={{ width: 62, height: 62, borderRadius: 10, background: "#ffffff", padding: 5, flexShrink: 0 }}>
                      <img src={product.thumbnail} alt={product.name} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.1em", color: "var(--amber-soft)" }}>
                        {badge} · {product.brandName}
                      </div>
                      <div style={{ fontSize: 13.5, fontWeight: 700, color: "#ffffff", marginTop: 2, lineHeight: 1.32 }}>
                        {product.name}
                      </div>
                    </div>
                    <strong style={{ fontSize: 14, color: "var(--cyan-soft)", whiteSpace: "nowrap" }}>
                      {formatMnt(product.price)}
                    </strong>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          CHAPTER 06 — HORIZONTAL SCROLLING PRODUCT RAIL
         ================================================================ */}
      <HorizontalProductRail />

      {/* ================================================================
          CHAPTER 07 — CINEMATIC VIDEO MEDIA WALL
         ================================================================ */}
      <VideoWall videos={CATALOG.videos} />

      {/* ================================================================
          CHAPTER 08 — INTERACTIVE CREATOR BENTO FINDER
         ================================================================ */}
      <CreatorBentoFinder />

      {/* ================================================================
          CHAPTER 09 — STUDIO RENTAL: A WARM CINEMATIC WORLD
         ================================================================ */}
      <section className="zm-section zm-warm-studio">
        <div className="zm-container">
          <div className="zm-warm-studio-grid">
            {/* Large Warm Studio Photograph */}
            <div
              style={{
                position: "relative",
                borderRadius: 28,
                overflow: "hidden",
                border: "1px solid var(--border-amber)",
                boxShadow: "0 32px 78px -26px rgba(0, 0, 0, 0.75)",
                aspectRatio: "16 / 10",
              }}
            >
              <img
                src="/images/scenes/studio-warm.webp"
                alt="Zoom Store Warm Tungsten Photography and Video Rental Studio"
                loading="lazy"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <span
                className="zm-pill"
                style={{
                  position: "absolute",
                  bottom: 16,
                  left: 16,
                  background: "rgba(22, 16, 12, 0.85)",
                  color: "var(--amber-soft)",
                  border: "1px solid var(--border-amber)",
                }}
              >
                <Camera size={12} /> PHOTO &amp; VIDEO STUDIO · ULAANBAATAR
              </span>
            </div>

            {/* Warm Editorial Details & Booking CTA */}
            <div>
              <div className="zm-eyebrow" style={{ color: "var(--amber-soft)" }}>
                STUDIO RENTAL · A DIFFERENT WORLD
              </div>
              <h2 className="zm-section-title" style={{ color: "#fff8ee" }}>
                YOUR NEXT CREATION STARTS HERE.
              </h2>
              <p style={{ marginTop: 14, fontSize: 15, color: "#d6c7b4", lineHeight: 1.75 }}>
                Zoom Store дэлгүүрийн дэргэдэх мэргэжлийн гэрэл зургийн болон видео зураг авалтын студи түрээсийн
                үйлчилгээ. Цагийн хуваарь болон захиалгыг манай менежертэй шууд холбогдон баталгаажуулаарай.
              </p>

              {/* Real Studio Gear Chips from Catalog */}
              <div style={{ marginTop: 20 }}>
                <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.14em", color: "var(--amber-soft)", marginBottom: 10 }}>
                  СТУДИЙН БОДИТ ТОНОГЛОЛУУД
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {realStudioEquipment.map((item) => (
                    <Link
                      key={item.id}
                      href={`/products/${item.id}`}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 8,
                        padding: "7px 12px",
                        borderRadius: 12,
                        background: "rgba(255,255,255,0.06)",
                        border: "1px solid rgba(243,166,74,0.28)",
                        fontSize: 12.5,
                        fontWeight: 600,
                        color: "#fff8ee",
                      }}
                    >
                      <span>{item.name}</span>
                      <span style={{ color: "var(--amber-soft)" }}>{formatMnt(item.price)}</span>
                    </Link>
                  ))}
                </div>
              </div>

              <div style={{ marginTop: 18, fontSize: 13.5, color: "#d6c7b4", display: "flex", alignItems: "flex-start", gap: 8 }}>
                <MapPin size={16} color="var(--amber)" style={{ flexShrink: 0, marginTop: 3 }} />
                <span>{STORE_CONFIG.storeLocation.address}</span>
              </div>

              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 26 }}>
                <Link href="/studio" className="zm-btn zm-btn-amber">
                  Студи түрээсийн мэдээлэл <ArrowRight size={15} />
                </Link>
                <a href={`tel:${STORE_CONFIG.phone}`} className="zm-btn zm-btn-glass">
                  <Phone size={14} /> {STORE_CONFIG.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Service Bar (Verified Delivery, Return, Social) */}
      <section style={{ background: "#07111f", borderTop: "1px solid var(--border-dark)", padding: "26px 0", color: "var(--silver)" }}>
        <div
          className="zm-container"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 18,
            flexWrap: "wrap",
            fontSize: 13,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18, flexWrap: "wrap" }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 7 }}>
              <Truck size={15} color="var(--cyan)" /> 500,000₮+ УБ хотод үнэгүй хүргэлт
            </span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 7 }}>
              <ShieldCheck size={15} color="var(--cyan)" /> DJI &amp; BENRO албан ёсны борлуулагч
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <a
              href={STORE_CONFIG.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "#ffffff", fontWeight: 600 }}
            >
              <Facebook size={14} color="var(--cyan)" /> Facebook
            </a>
            <a
              href={STORE_CONFIG.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "#ffffff", fontWeight: 600 }}
            >
              <Instagram size={14} color="var(--cyan)" /> Instagram
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
