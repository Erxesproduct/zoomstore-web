import Link from "next/link";
import {
  ArrowRight,
  Camera,
  Facebook,
  Instagram,
  MapPin,
  Phone,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import { CATALOG, getProductsByWorld } from "@/lib/catalog";
import { STORE_CONFIG } from "@/lib/store-config";
import type { Product } from "@/lib/types";
import { CreatorWorlds } from "@/components/CreatorWorlds";
import { CreatorFinder } from "@/components/CreatorFinder";
import { VideoGallery } from "@/components/VideoGallery";
import { ProductCard } from "@/components/ProductCard";

function pickUniqueInStock(
  candidates: Product[],
  usedIds: Set<number>,
  limit: number,
  priorityKeywords: string[] = []
): Product[] {
  const inStock = candidates.filter((p) => p.inStock && !usedIds.has(p.id));
  const picked: Product[] = [];

  for (const kw of priorityKeywords) {
    const low = kw.toLowerCase();
    const match = inStock.find(
      (p) =>
        !picked.some((x) => x.id === p.id) &&
        `${p.name} ${p.brandName}`.toLowerCase().includes(low)
    );
    if (match) picked.push(match);
  }

  for (const p of inStock) {
    if (picked.length >= limit) break;
    if (!picked.some((x) => x.id === p.id)) picked.push(p);
  }

  const final = picked.slice(0, limit);
  final.forEach((p) => usedIds.add(p.id));
  return final;
}

export default function HomePage() {
  const usedIds = new Set<number>();

  const droneAll = getProductsByWorld("drone");
  const cameraAll = getProductsByWorld("camera");
  const filmmakingAll = getProductsByWorld("filmmaking");
  const studioAll = getProductsByWorld("studio");

  const worldDrone = pickUniqueInStock(droneAll, usedIds, 4, ["mavic", "mini 5", "mini 4", "avata", "neo"]);
  const worldCamera = pickUniqueInStock(cameraAll, usedIds, 4, ["osmo 360", "pocket 4", "pocket 3", "action 5"]);
  const worldFilmmaking = pickUniqueInStock(filmmakingAll, usedIds, 4, ["rs 4 pro", "rs 4 mini", "mic mini", "ronin"]);
  const worldStudio = pickUniqueInStock(studioAll, usedIds, 4, ["smoke", "qr-p70", "godox", "led", "ulanzi"]);

  const featuredExhibition = pickUniqueInStock(
    [
      ...CATALOG.products.filter((p) => p.discountPercent > 0),
      ...CATALOG.products.filter((p) => p.isBestseller),
      ...CATALOG.products,
    ],
    usedIds,
    8
  );

  const activeBrands = CATALOG.brands.filter((b) => b.count > 0);
  const featuredVideos = CATALOG.videos.slice(0, 8);

  return (
    <>
      {/* 1. HERO — CINEMATIC CREATOR STUDIO (Preserves Left Negative Space & Right Gear Composition) */}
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
            <div className="zm-eyebrow">
              <Sparkles size={13} color="var(--amber)" />
              <span>THE CREATOR UNIVERSE · DJI &amp; BENRO OFFICIAL</span>
            </div>

            <h1 className="zm-hero-h1">
              CAPTURE WHAT
              <br />
              <span>OTHERS CAN&apos;T.</span>
            </h1>

            <p
              style={{
                margin: "20px 0 0",
                fontSize: 16,
                lineHeight: 1.7,
                color: "rgba(245, 247, 250, 0.88)",
                maxWidth: 460,
              }}
            >
              {STORE_CONFIG.heroSublineMn}
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 30 }}>
              <Link href="/products" className="zm-btn zm-btn-cyan">
                ТӨХӨӨРӨМЖҮҮД ҮЗЭХ <ArrowRight size={15} />
              </Link>
              <Link href="/videos" className="zm-btn zm-btn-glass">
                <Play size={14} fill="currentColor" /> БИЧЛЭГ ҮЗЭХ ({CATALOG.stats.totalVideos})
              </Link>
            </div>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 24,
                marginTop: 36,
                paddingTop: 22,
                borderTop: "1px solid rgba(196, 205, 215, 0.18)",
                fontSize: 12,
                color: "var(--silver)",
              }}
            >
              <div>
                <div className="zm-display" style={{ fontSize: 24, fontWeight: 700, color: "#ffffff" }}>
                  {CATALOG.stats.totalProducts}
                </div>
                <div>Албан ёсны төхөөрөмж</div>
              </div>
              <div>
                <div className="zm-display" style={{ fontSize: 24, fontWeight: 700, color: "var(--cyan-soft)" }}>
                  {CATALOG.stats.totalVideos}
                </div>
                <div>Бодит видео туршилт</div>
              </div>
              <div>
                <div className="zm-display" style={{ fontSize: 24, fontWeight: 700, color: "var(--amber-soft)" }}>
                  500,000₮+
                </div>
                <div>Хот дотор үнэгүй хүргэлт</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2 & 3. SIGNATURE SCROLL JOURNEY — FOUR WORLDS OF CREATION */}
      <CreatorWorlds
        drone={worldDrone}
        camera={worldCamera}
        filmmaking={worldFilmmaking}
        studio={worldStudio}
        counts={{
          drone: droneAll.length,
          camera: cameraAll.length,
          filmmaking: filmmakingAll.length,
          studio: studioAll.length,
        }}
      />

      {/* 4. INTERACTIVE CREATOR EQUIPMENT FINDER */}
      <CreatorFinder />

      {/* 5. CLEAN WHITE EXHIBITION — FEATURED, SPECIAL OFFERS & BRANDS */}
      <section className="zm-section" style={{ background: "var(--clean-white)" }}>
        <div className="zm-container">
          <div className="zm-section-head">
            <div>
              <div className="zm-eyebrow">FEATURED · SPECIAL OFFERS · ACCESSORIES</div>
              <h2 className="zm-section-title" style={{ color: "var(--ink-dark)" }}>
                Бэлэн төхөөрөмж ба онцлох саналууд
              </h2>
              <p className="zm-section-sub" style={{ color: "var(--ink-muted)" }}>
                DJI, STARTRC, GODOX, Ulanzi, Samsung болон Starlink-ийн албан ёсны баталгаатай төхөөрөмжүүд.
              </p>
            </div>
            <Link href="/products?sale=1" className="zm-btn zm-btn-amber zm-btn-sm">
              Хямдралтай ({CATALOG.stats.saleProducts}) <ArrowRight size={14} />
            </Link>
          </div>

          {/* Partner Brand Strip */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 32 }}>
            {activeBrands.map((b) => (
              <Link
                key={b.id}
                href={`/products?brand=${encodeURIComponent(b.name)}`}
                className="zm-card"
                style={{
                  padding: "10px 16px",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  borderRadius: 999,
                }}
              >
                {b.image && (
                  <img
                    src={b.image}
                    alt={b.name}
                    loading="lazy"
                    style={{ width: 22, height: 22, objectFit: "contain", borderRadius: 4 }}
                  />
                )}
                <span style={{ fontSize: 13, fontWeight: 800, color: "var(--ink-dark)" }}>{b.name}</span>
                <span style={{ fontSize: 12, color: "var(--ink-muted)" }}>{b.count}</span>
              </Link>
            ))}
            <Link
              href="/products?brand=BENRO"
              className="zm-card"
              style={{
                padding: "10px 16px",
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                borderRadius: 999,
              }}
            >
              <span style={{ fontSize: 13, fontWeight: 800, color: "#0b74d1" }}>BENRO</span>
              <span style={{ fontSize: 11.5, color: "var(--ink-muted)" }}>Албан ёсны түнш</span>
            </Link>
          </div>

          <div className="zm-grid-4">
            {featuredExhibition.map((prod) => (
              <ProductCard key={prod.id} product={prod} surface="light" />
            ))}
          </div>
        </div>
      </section>

      {/* 6. VIDEO GALLERY — SEE IT IN ACTION */}
      <section
        className="zm-section"
        style={{
          background:
            "radial-gradient(ellipse 60% 45% at 50% 0%, rgba(58, 169, 255, 0.16), transparent 64%), var(--navy)",
          color: "#ffffff",
        }}
      >
        <div className="zm-container">
          <div className="zm-section-head">
            <div>
              <div className="zm-eyebrow">
                <Play size={13} fill="currentColor" />
                <span>OFFICIAL VIDEO GALLERY · {CATALOG.stats.totalVideos} ВИДЕО</span>
              </div>
              <h2 className="zm-section-title" style={{ color: "#ffffff" }}>
                SEE IT IN ACTION.
              </h2>
              <p className="zm-section-sub" style={{ color: "var(--silver)" }}>
                DJI RS 4 Mini, Avata, Osmo Pocket, Action болон дагалдах хэрэгслүүдийн бодит бичлэгүүд — дарж үзээд
                шууд бүтээгдэхүүн рүү ороорой.
              </p>
            </div>
            <Link href="/videos" className="zm-btn zm-btn-glass zm-btn-sm">
              Бүх {CATALOG.stats.totalVideos} видео <ArrowRight size={14} />
            </Link>
          </div>

          <VideoGallery videos={featuredVideos} showAllLink />
        </div>
      </section>

      {/* 7. DEDICATED STUDIO RENTAL EXPERIENCE — YOUR NEXT CREATION STARTS HERE */}
      <section className="zm-section" style={{ background: "#ffffff" }}>
        <div className="zm-container">
          <div
            className="zm-card-dark"
            style={{
              padding: "clamp(26px, 4vw, 48px)",
              background:
                "radial-gradient(ellipse 56% 65% at 85% 25%, rgba(243, 166, 74, 0.2), transparent 62%), linear-gradient(135deg, #07111f 0%, #152438 100%)",
              borderColor: "var(--border-cyan)",
            }}
          >
            <div className="zm-world-stage" style={{ marginBottom: 0 }}>
              <div>
                <div className="zm-eyebrow" style={{ color: "var(--amber-soft)" }}>
                  <Camera size={14} />
                  <span>ZOOM STORE PHOTO &amp; VIDEO STUDIO RENTAL</span>
                </div>
                <h2 className="zm-section-title" style={{ color: "#ffffff" }}>
                  YOUR NEXT CREATION STARTS HERE.
                </h2>
                <p style={{ marginTop: 14, fontSize: 15, color: "var(--silver)", lineHeight: 1.72 }}>
                  Zoom Store нь тоног төхөөрөмжийн худалдаанаас гадна мэргэжлийн гэрэл зургийн болон видео зураг
                  авалтын студи түрээсийн үйлчилгээг үзүүлдэг. БГД, Нарны гүүрний баруун урд 4б байр дахь манай
                  студид Godox гэрэлтүүлэг, софтбокс, утааны машин болон зураг авалтын тоноглол бэлэн.
                </p>

                <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 26 }}>
                  <Link href="/studio" className="zm-btn zm-btn-amber">
                    Студи түрээсийн мэдээлэл <ArrowRight size={15} />
                  </Link>
                  <a href={`tel:${STORE_CONFIG.phone}`} className="zm-btn zm-btn-glass">
                    <Phone size={14} /> Захиалах: {STORE_CONFIG.phone}
                  </a>
                </div>
              </div>

              <div
                style={{
                  borderRadius: 20,
                  overflow: "hidden",
                  border: "1px solid var(--border-amber)",
                  aspectRatio: "16 / 10",
                }}
              >
                <img
                  src="/images/scenes/hero-zoom.webp"
                  alt="Zoom Store Photo and Video Studio"
                  loading="lazy"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. OFFICIAL SOCIAL CHANNELS & VERIFIED DELIVERY PROMISE */}
      <section className="zm-section-tight" style={{ background: "var(--clean-white)", borderTop: "1px solid var(--border-light)" }}>
        <div className="zm-container">
          <div className="zm-grid-4">
            <div className="zm-card" style={{ padding: 20 }}>
              <MapPin size={20} color="#0b74d1" />
              <div style={{ fontSize: 14.5, fontWeight: 800, marginTop: 10 }}>Дэлгүүр &amp; Студи хаяг</div>
              <div style={{ fontSize: 13, color: "var(--ink-muted)", marginTop: 5, lineHeight: 1.55 }}>
                {STORE_CONFIG.storeLocation.address}
              </div>
            </div>

            <div className="zm-card" style={{ padding: 20 }}>
              <Truck size={20} color="#0b74d1" />
              <div style={{ fontSize: 14.5, fontWeight: 800, marginTop: 10 }}>500,000₮+ Үнэгүй хүргэлт</div>
              <div style={{ fontSize: 13, color: "var(--ink-muted)", marginTop: 5, lineHeight: 1.55 }}>
                УБ хот дотор 10,000₮ · 500,000₮-с дээш 24–48 цагт ҮНЭГҮЙ хүргэнэ.
              </div>
            </div>

            <div className="zm-card" style={{ padding: 20 }}>
              <RotateCcw size={20} color="#0b74d1" />
              <div style={{ fontSize: 14.5, fontWeight: 800, marginTop: 10 }}>24 цагийн буцаалт / солилт</div>
              <div style={{ fontSize: 13, color: "var(--ink-muted)", marginTop: 5, lineHeight: 1.55 }}>
                Бүрэн сав баглаа боодолтой тохиолдолд дэлгүүр дээр буцаах эсвэл солих боломжтой.
              </div>
            </div>

            <div className="zm-card" style={{ padding: 20 }}>
              <ShieldCheck size={20} color="#0b74d1" />
              <div style={{ fontSize: 14.5, fontWeight: 800, marginTop: 10 }}>Албан ёсны сувгууд</div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
                <a
                  href={STORE_CONFIG.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="zm-btn zm-btn-light zm-btn-sm"
                >
                  <Facebook size={13} /> Facebook
                </a>
                <a
                  href={STORE_CONFIG.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="zm-btn zm-btn-light zm-btn-sm"
                >
                  <Instagram size={13} /> Instagram
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
