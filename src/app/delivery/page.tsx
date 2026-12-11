import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, Phone, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { STORE_CONFIG, formatMnt } from "@/lib/store-config";

export const metadata: Metadata = {
  title: "Хүргэлт ба Захиалгын журам | ZOOM STORE",
  description:
    "Zoom Store хүргэлтийн нөхцөл (500,000₮+ үнэгүй, доош 10,000₮), орон нутгийн тээвэр, 24 цагийн буцаалт болон НӨАТ-ын мэдээлэл.",
};

export default function DeliveryPage() {
  return (
    <section className="zm-section" style={{ paddingTop: 42 }}>
      <div className="zm-container">
        <div className="zm-section-head">
          <div>
            <div className="zm-eyebrow">DELIVERY ZONES &amp; POLICIES</div>
            <h1 className="zm-section-title" style={{ color: "var(--ink-dark)" }}>
              Хүргэлт, төлбөр ба буцаалтын журам
            </h1>
            <p className="zm-section-sub" style={{ color: "var(--ink-muted)" }}>
              Улаанбаатар хот доторх хүргэлт, Нарны гүүрний баруун урд 4б байр дахь дэлгүүрээс авах болон 21 аймгийн
              унаа, шуудангийн нөхцөлүүд.
            </p>
          </div>
          <Link href="/products" className="zm-btn zm-btn-cyan zm-btn-sm">
            Бүтээгдэхүүн үзэх <ArrowRight size={14} />
          </Link>
        </div>

        <div className="zm-grid-3" style={{ marginBottom: 42 }}>
          {STORE_CONFIG.deliveryZones.map((zone) => (
            <div key={zone.id} className="zm-card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                <Truck size={20} color="#0b74d1" />
                <span
                  className="zm-pill"
                  style={{
                    background: zone.fee === 0 ? "rgba(22,163,74,0.12)" : "rgba(58,169,255,0.14)",
                    color: zone.fee === 0 ? "#166534" : "#0b5cb0",
                  }}
                >
                  {zone.fee === 0 ? "Үнэгүй" : formatMnt(zone.fee)}
                </span>
              </div>
              <h2 style={{ margin: 0, fontSize: 17, fontWeight: 800 }}>{zone.title}</h2>
              <p style={{ margin: 0, fontSize: 13.5, color: "var(--ink-body)", lineHeight: 1.65 }}>{zone.coverage}</p>
              <div style={{ fontSize: 12.5, color: "var(--ink-muted)", marginTop: "auto", paddingTop: 10, borderTop: "1px solid var(--border-light)" }}>
                <div>
                  <strong>Хугацаа:</strong> {zone.eta}
                </div>
                <div style={{ marginTop: 4 }}>{zone.note}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Status Workflow */}
        <div className="zm-card" style={{ marginBottom: 32 }}>
          <div className="zm-eyebrow">ORDER LIFECYCLE</div>
          <h2 className="zm-display" style={{ margin: "6px 0 18px", fontSize: 28 }}>
            Захиалгын төлөвийн үе шатууд
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 14 }}>
            {STORE_CONFIG.orderStatuses
              .filter((s) => s.step > 0)
              .map((st) => (
                <div
                  key={st.key}
                  style={{
                    padding: 16,
                    borderRadius: 14,
                    background: "var(--clean-white)",
                    border: "1px solid var(--border-light)",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#0b63b8", fontSize: 11, fontWeight: 800 }}>
                    <CheckCircle2 size={15} /> ШАТ 0{st.step}
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 800, marginTop: 6 }}>{st.label}</div>
                  <p style={{ margin: "6px 0 0", fontSize: 13, color: "var(--ink-muted)", lineHeight: 1.55 }}>
                    {st.description}
                  </p>
                </div>
              ))}
          </div>
        </div>

        {/* Return & VAT Policy */}
        <div id="return-policy" className="zm-grid-3">
          <div className="zm-card">
            <ShieldCheck size={22} color="#0b74d1" />
            <h3 style={{ margin: "12px 0 8px", fontSize: 17, fontWeight: 800 }}>Төлбөр &amp; НӨАТ</h3>
            <p style={{ margin: 0, fontSize: 13.5, color: "var(--ink-body)", lineHeight: 1.65 }}>
              {STORE_CONFIG.paymentPolicyNote} {STORE_CONFIG.vatPolicyNote}
            </p>
          </div>

          <div className="zm-card">
            <RotateCcw size={22} color="#0b74d1" />
            <h3 style={{ margin: "12px 0 8px", fontSize: 17, fontWeight: 800 }}>24 цагийн буцаалт / солилт</h3>
            <p style={{ margin: 0, fontSize: 13.5, color: "var(--ink-body)", lineHeight: 1.65 }}>
              {STORE_CONFIG.returnPolicyNote}
            </p>
          </div>

          <div className="zm-card">
            <MapPin size={22} color="#0b74d1" />
            <h3 style={{ margin: "12px 0 8px", fontSize: 17, fontWeight: 800 }}>Дэлгүүр ба Лавлах</h3>
            <p style={{ margin: 0, fontSize: 13.5, color: "var(--ink-body)", lineHeight: 1.65 }}>
              {STORE_CONFIG.storeLocation.address}
              <br />
              <a href={`tel:${STORE_CONFIG.phone}`} style={{ display: "inline-flex", alignItems: "center", gap: 6, marginTop: 8, fontWeight: 800 }}>
                <Phone size={14} /> {STORE_CONFIG.phone}
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
