import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { CATALOG } from "@/lib/catalog";
import { STORE_CONFIG } from "@/lib/store-config";

export const metadata: Metadata = {
  title: "Бидний тухай | ZOOM STORE",
  description:
    "Zoom Store — DJI, BENRO брэндийн албан ёсны борлуулагч, дрон, камер, студийн гэрэлтүүлэг болон студи түрээсийн үйлчилгээ.",
};

export default function AboutPage() {
  return (
    <>
      <section className="zm-section" style={{ background: "var(--navy)", color: "#ffffff", paddingTop: 54 }}>
        <div className="zm-container">
          <div className="zm-world-stage" style={{ marginBottom: 0 }}>
            <div>
              <div className="zm-eyebrow">ABOUT ZOOM STORE</div>
              <h1 className="zm-section-title" style={{ color: "#ffffff" }}>
                {CATALOG.about.title}
              </h1>
              <p style={{ marginTop: 18, fontSize: 15.5, color: "var(--silver)", lineHeight: 1.8, whiteSpace: "pre-line" }}>
                {CATALOG.about.body}
              </p>

              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 28 }}>
                <Link href="/products" className="zm-btn zm-btn-cyan">
                  Бүх {CATALOG.stats.totalProducts} төхөөрөмж <ArrowRight size={15} />
                </Link>
                <Link href="/studio" className="zm-btn zm-btn-glass">
                  Студи түрээс
                </Link>
              </div>
            </div>

            <div
              style={{
                borderRadius: 24,
                overflow: "hidden",
                border: "1px solid var(--border-cyan)",
                boxShadow: "var(--shadow-float)",
                aspectRatio: "16 / 10",
              }}
            >
              <img
                src="/images/scenes/hero-zoom.webp"
                alt="Zoom Store Studio"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="zm-section" style={{ background: "var(--clean-white)" }}>
        <div className="zm-container">
          <div className="zm-grid-3">
            <div className="zm-card">
              <MapPin size={22} color="#0b74d1" />
              <h2 style={{ margin: "12px 0 8px", fontSize: 18, fontWeight: 800 }}>Хаяг байршил</h2>
              <p style={{ margin: 0, fontSize: 14, color: "var(--ink-body)", lineHeight: 1.7 }}>
                {STORE_CONFIG.storeLocation.address}
              </p>
            </div>

            <div className="zm-card">
              <Phone size={22} color="#0b74d1" />
              <h2 style={{ margin: "12px 0 8px", fontSize: 18, fontWeight: 800 }}>Холбоо барих</h2>
              <div style={{ display: "grid", gap: 8, fontSize: 14 }}>
                <a href={`tel:${STORE_CONFIG.phone}`} style={{ fontWeight: 700 }}>
                  Утас: {STORE_CONFIG.phone}
                </a>
                <a href={`mailto:${STORE_CONFIG.email}`} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                  <Mail size={15} /> {STORE_CONFIG.email}
                </a>
              </div>
            </div>

            <div className="zm-card">
              <h2 style={{ margin: "0 0 12px", fontSize: 18, fontWeight: 800 }}>Албан ёсны сувгууд</h2>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <a
                  href={STORE_CONFIG.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="zm-btn zm-btn-light zm-btn-sm"
                >
                  <Facebook size={14} /> Facebook
                </a>
                <a
                  href={STORE_CONFIG.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="zm-btn zm-btn-light zm-btn-sm"
                >
                  <Instagram size={14} /> Instagram
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
