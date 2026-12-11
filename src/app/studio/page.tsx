import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Camera, Facebook, Instagram, MapPin, Phone, Sparkles } from "lucide-react";
import { getProductsByWorld } from "@/lib/catalog";
import { STORE_CONFIG } from "@/lib/store-config";
import { ProductCard } from "@/components/ProductCard";

export const metadata: Metadata = {
  title: "Студи түрээс | ZOOM STORE",
  description:
    "Zoom Store гэрэл зургийн болон видео зураг авалтын студи түрээсийн үйлчилгээ — БГД, 24-р хороо, Нарны гүүрний баруун урд 4б байр.",
};

export default function StudioPage() {
  const studioGear = getProductsByWorld("studio").filter((p) => p.inStock).slice(0, 8);

  return (
    <>
      <section
        className="zm-section"
        style={{
          background:
            "radial-gradient(ellipse 60% 55% at 80% 18%, rgba(243, 166, 74, 0.2), transparent 62%), var(--navy)",
          color: "#ffffff",
          paddingTop: 54,
        }}
      >
        <div className="zm-container">
          <div className="zm-world-stage" style={{ marginBottom: 0 }}>
            <div>
              <div className="zm-eyebrow" style={{ color: "var(--amber-soft)" }}>
                <Camera size={14} />
                <span>STUDIO RENTAL · ULAANBAATAR</span>
              </div>
              <h1 className="zm-section-title" style={{ color: "#ffffff" }}>
                YOUR NEXT CREATION STARTS HERE.
              </h1>
              <p style={{ marginTop: 16, fontSize: 15.5, color: "var(--silver)", lineHeight: 1.75 }}>
                Zoom Store нь мэргэжлийн гэрэл зургийн болон видео бүтээлийн студи түрээсийн үйлчилгээг санал болгож
                байна. Студийн цагийн хуваарь, түрээсийн нөхцөл болон нэмэлт тоног төхөөрөмжийн захиалгыг манай
                менежертэй шууд холбогдон баталгаажуулна уу.
              </p>

              <div
                style={{
                  marginTop: 22,
                  padding: 18,
                  borderRadius: 16,
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid var(--border-cyan)",
                  display: "grid",
                  gap: 10,
                  fontSize: 14,
                }}
              >
                <div style={{ display: "flex", alignItems: "flex-start", gap: 9 }}>
                  <MapPin size={16} color="var(--cyan)" style={{ flexShrink: 0, marginTop: 3 }} />
                  <span>{STORE_CONFIG.storeLocation.address}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                  <Phone size={16} color="var(--amber)" />
                  <strong>Цаг захиалах утас: {STORE_CONFIG.phone}</strong>
                </div>
              </div>

              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 24 }}>
                <a href={`tel:${STORE_CONFIG.phone}`} className="zm-btn zm-btn-amber">
                  <Phone size={15} /> {STORE_CONFIG.phone} руу залгах
                </a>
                <a
                  href={STORE_CONFIG.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="zm-btn zm-btn-glass"
                >
                  <Facebook size={15} /> Facebook мессеж
                </a>
                <a
                  href={STORE_CONFIG.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="zm-btn zm-btn-glass"
                >
                  <Instagram size={15} /> Instagram
                </a>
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
                alt="Zoom Store Studio Environment"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="zm-section" style={{ background: "var(--clean-white)" }}>
        <div className="zm-container">
          <div className="zm-section-head">
            <div>
              <div className="zm-eyebrow">
                <Sparkles size={13} />
                <span>STUDIO LIGHTING &amp; GEAR</span>
              </div>
              <h2 className="zm-section-title" style={{ color: "var(--ink-dark)" }}>
                Студийн гэрэлтүүлэг ба тоноглол
              </h2>
            </div>
            <Link href="/products?world=studio" className="zm-link-more">
              Бүх студийн хэрэгсэл <ArrowRight size={15} />
            </Link>
          </div>

          <div className="zm-grid-4">
            {studioGear.map((prod) => (
              <ProductCard key={prod.id} product={prod} surface="light" />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
