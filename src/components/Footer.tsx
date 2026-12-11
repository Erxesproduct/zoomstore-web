import Link from "next/link";
import { Aperture, Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { CATALOG, CATEGORY_IDS } from "@/lib/catalog";
import { STORE_CONFIG } from "@/lib/store-config";

export function Footer() {
  return (
    <footer className="zm-footer">
      <div className="zm-container">
        <div className="zm-footer-grid">
          {/* Brand Column */}
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 11 }}>
              <span className="zm-brand-mark">
                <Aperture size={20} />
              </span>
              <div>
                <div className="zm-brand-title" style={{ fontSize: 22 }}>
                  ZOOM STORE
                </div>
                <div className="zm-brand-sub">THE CREATOR UNIVERSE</div>
              </div>
            </div>

            <p style={{ marginTop: 16, fontSize: 13.5, lineHeight: 1.72, color: "var(--silver)", maxWidth: 320 }}>
              {CATALOG.shop.description ||
                "DJI, BENRO брэндийн албан ёсны борлуулагч — фото болон видео камер, дрон, студийн гэрэлтүүлэг болон гэрэл зургийн студи түрээс."}
            </p>

            <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
              <a
                href={STORE_CONFIG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="zm-icon-btn"
                aria-label="Zoom Store Facebook"
              >
                <Facebook size={16} />
              </a>
              <a
                href={STORE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="zm-icon-btn"
                aria-label="Zoom Store Instagram"
              >
                <Instagram size={16} />
              </a>
            </div>
          </div>

          {/* Categories */}
          <div>
            <div className="zm-eyebrow" style={{ marginBottom: 14 }}>
              БҮТЭЭГДЭХҮҮН
            </div>
            <div style={{ display: "grid", gap: 9 }}>
              <Link href="/products?brand=DJI" className="zm-footer-link">
                DJI Төхөөрөмжүүд ({CATALOG.stats.djiCount})
              </Link>
              <Link href="/products?brand=BENRO" className="zm-footer-link">
                BENRO (Албан ёсны түнш)
              </Link>
              <Link href={`/products?category=${CATEGORY_IDS.DJI_DRONE}`} className="zm-footer-link">
                DJI Дрон ба Агаарын зураг
              </Link>
              <Link href={`/products?category=${CATEGORY_IDS.VIDEO_LIGHTS}`} className="zm-footer-link">
                Видео ба Студийн гэрэл
              </Link>
              <Link href={`/products?category=${CATEGORY_IDS.CAMERA_LENS_GEAR}`} className="zm-footer-link">
                Камер, дурангийн хэрэгсэл
              </Link>
              <Link href="/products?sale=1" className="zm-footer-link">
                Хямдралтай ({CATALOG.stats.saleProducts})
              </Link>
            </div>
          </div>

          {/* Creator Services */}
          <div>
            <div className="zm-eyebrow" style={{ marginBottom: 14 }}>
              ҮЙЛЧИЛГЭЭ &amp; МЭДЭЭЛЭЛ
            </div>
            <div style={{ display: "grid", gap: 9 }}>
              <Link href="/videos" className="zm-footer-link">
                Видео галерей ({CATALOG.stats.totalVideos})
              </Link>
              <Link href="/studio" className="zm-footer-link">
                Гэрэл зургийн студи түрээс
              </Link>
              <Link href="/delivery" className="zm-footer-link">
                Хүргэлт ба төлбөрийн журам
              </Link>
              <Link href="/delivery#return-policy" className="zm-footer-link">
                24 цагийн буцаалт ба солилт
              </Link>
              <Link href="/orders" className="zm-footer-link">
                Миний захиалгууд
              </Link>
              <Link href="/about" className="zm-footer-link">
                Бидний тухай
              </Link>
            </div>
          </div>

          {/* Contact & Store Location */}
          <div>
            <div className="zm-eyebrow" style={{ marginBottom: 14 }}>
              ХОЛБОО БАРИХ
            </div>
            <div style={{ display: "grid", gap: 11, fontSize: 13.5 }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 9 }}>
                <MapPin size={16} color="var(--cyan)" style={{ flexShrink: 0, marginTop: 3 }} />
                <span>{STORE_CONFIG.storeLocation.address}</span>
              </div>
              <a
                href={`tel:${STORE_CONFIG.phone}`}
                style={{ display: "inline-flex", alignItems: "center", gap: 9, color: "#ffffff", fontWeight: 700 }}
              >
                <Phone size={15} color="var(--cyan)" /> {STORE_CONFIG.phone}
              </a>
              <a
                href={`mailto:${STORE_CONFIG.email}`}
                style={{ display: "inline-flex", alignItems: "center", gap: 9 }}
              >
                <Mail size={15} color="var(--cyan)" /> {STORE_CONFIG.email}
              </a>
              <div
                style={{
                  marginTop: 6,
                  padding: "10px 12px",
                  borderRadius: 12,
                  background: "rgba(58,169,255,0.09)",
                  border: "1px solid var(--border-cyan)",
                  fontSize: 12,
                  color: "var(--cyan-soft)",
                }}
              >
                500,000₮+ худалдан авалтад УБ хот дотор ҮНЭГҮЙ хүргэлт (24–48 цаг).
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: 48,
            paddingTop: 22,
            borderTop: "1px solid var(--border-dark)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 12,
            fontSize: 12,
            color: "rgba(196, 205, 215, 0.65)",
          }}
        >
          <span>© {new Date().getFullYear()} Zoom Store Mongolia · zoomstore.mn</span>
          <span>DJI &amp; BENRO Authorized Dealer · Ulaanbaatar</span>
        </div>
      </div>
    </footer>
  );
}
