"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, CheckCircle2, Info, ShieldCheck, Truck } from "lucide-react";
import { useStore } from "@/lib/store-context";
import { STORE_CONFIG, calculateDeliveryFee, formatMnt } from "@/lib/store-config";

const UB_DISTRICTS = [
  "Баянгол дүүрэг",
  "Сүхбаатар дүүрэг",
  "Хан-Уул дүүрэг",
  "Баянзүрх дүүрэг",
  "Чингэлтэй дүүрэг",
  "Сонгинохайрхан дүүрэг",
  "Орон нутаг",
];

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartSubtotal, placeOrder } = useStore();

  const [deliveryZoneId, setDeliveryZoneId] = useState(STORE_CONFIG.deliveryZones[0].id);
  const [paymentMethod, setPaymentMethod] = useState<"qpay_pending" | "store_pickup_pay">("qpay_pending");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [district, setDistrict] = useState(UB_DISTRICTS[0]);
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);

  const selectedZone =
    STORE_CONFIG.deliveryZones.find((z) => z.id === deliveryZoneId) || STORE_CONFIG.deliveryZones[0];
  const deliveryFee = calculateDeliveryFee(deliveryZoneId, cartSubtotal);
  const total = cartSubtotal + deliveryFee;

  if (cart.length === 0) {
    return (
      <section className="zm-section" style={{ paddingTop: 42 }}>
        <div className="zm-container">
          <div className="zm-card" style={{ textAlign: "center", padding: "64px 24px" }}>
            <h1 className="zm-display" style={{ margin: 0, fontSize: 28 }}>
              Захиалах бүтээгдэхүүн алга байна
            </h1>
            <p style={{ color: "var(--ink-muted)", fontSize: 14, marginTop: 8 }}>
              Эхлээд сагсандаа төхөөрөмж нэмнэ үү.
            </p>
            <div style={{ marginTop: 22 }}>
              <Link href="/products" className="zm-btn zm-btn-cyan">
                Бүтээгдэхүүн үзэх <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Хүлээн авагчийн нэрээ оруулна уу.");
      return;
    }
    if (!phone.trim() || phone.trim().length < 6) {
      setError("Холбоо барих утасны дугаараа зөв оруулна уу.");
      return;
    }
    if (!selectedZone.isPickup && !address.trim()) {
      setError("Хүргүүлэх дэлгэрэнгүй хаягаа оруулна уу.");
      return;
    }

    setError(null);
    const order = placeOrder({
      paymentMethod,
      deliveryZoneId: selectedZone.id,
      deliveryZoneName: selectedZone.title,
      deliveryFee,
      subtotal: cartSubtotal,
      total,
      customer: {
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim() || undefined,
        district: selectedZone.isPickup ? "Баянгол дүүрэг" : district,
        address: selectedZone.isPickup ? STORE_CONFIG.storeLocation.address : address.trim(),
        notes: notes.trim() || undefined,
      },
      items: cart,
    });

    router.push(`/orders?new=${encodeURIComponent(order.orderNumber)}`);
  };

  return (
    <section className="zm-section" style={{ paddingTop: 42 }}>
      <div className="zm-container">
        <div className="zm-section-head" style={{ marginBottom: 24 }}>
          <div>
            <div className="zm-eyebrow">CHECKOUT · ZOOM STORE</div>
            <h1 className="zm-section-title" style={{ color: "var(--ink-dark)" }}>
              Захиалга баталгаажуулах
            </h1>
          </div>
          <Link href="/cart" className="zm-link-more">
            ← Сагс руу буцах
          </Link>
        </div>

        <form onSubmit={handleSubmit} className="zm-checkout-grid">
          <div style={{ display: "grid", gap: 20 }}>
            {/* 1. Delivery Zone */}
            <div className="zm-card">
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                <Truck size={18} color="#0b74d1" />
                <h2 style={{ margin: 0, fontSize: 17, fontWeight: 800 }}>1. Хүргэлтийн нөхцөл сонгох</h2>
              </div>

              <div style={{ display: "grid", gap: 10 }}>
                {STORE_CONFIG.deliveryZones.map((zone) => {
                  const zoneFee = calculateDeliveryFee(zone.id, cartSubtotal);
                  const active = zone.id === deliveryZoneId;
                  return (
                    <label
                      key={zone.id}
                      style={{
                        display: "block",
                        padding: 15,
                        borderRadius: 14,
                        border: `1.5px solid ${active ? "var(--cyan)" : "var(--border-light)"}`,
                        background: active ? "rgba(58,169,255,0.08)" : "var(--clean-white)",
                        cursor: "pointer",
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <input
                            type="radio"
                            name="deliveryZone"
                            value={zone.id}
                            checked={active}
                            onChange={() => setDeliveryZoneId(zone.id)}
                          />
                          <strong style={{ fontSize: 14.5 }}>{zone.title}</strong>
                        </div>
                        <span style={{ fontSize: 14, fontWeight: 800, color: zoneFee === 0 ? "#166534" : "var(--ink-dark)" }}>
                          {zoneFee === 0 ? "Үнэгүй" : formatMnt(zoneFee)}
                        </span>
                      </div>
                      <div style={{ fontSize: 12.5, color: "var(--ink-muted)", marginTop: 6, paddingLeft: 24 }}>
                        {zone.coverage} · {zone.eta}
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* 2. Customer Info */}
            <div className="zm-card">
              <h2 style={{ margin: "0 0 14px", fontSize: 17, fontWeight: 800 }}>2. Хүлээн авагчийн мэдээлэл</h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12 }}>
                <div>
                  <label htmlFor="zm-name" style={{ display: "block", fontSize: 12.5, fontWeight: 700, marginBottom: 6 }}>
                    Овог, нэр *
                  </label>
                  <input
                    id="zm-name"
                    className="zm-input"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ж: Бат-Эрдэнэ"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="zm-phone" style={{ display: "block", fontSize: 12.5, fontWeight: 700, marginBottom: 6 }}>
                    Утасны дугаар *
                  </label>
                  <input
                    id="zm-phone"
                    className="zm-input"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="77179922"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="zm-email" style={{ display: "block", fontSize: 12.5, fontWeight: 700, marginBottom: 6 }}>
                    И-мэйл (баримт авах)
                  </label>
                  <input
                    id="zm-email"
                    type="email"
                    className="zm-input"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                  />
                </div>
                {!selectedZone.isPickup && (
                  <div>
                    <label htmlFor="zm-district" style={{ display: "block", fontSize: 12.5, fontWeight: 700, marginBottom: 6 }}>
                      Дүүрэг / Бүс
                    </label>
                    <select
                      id="zm-district"
                      className="zm-input"
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                    >
                      {UB_DISTRICTS.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              {!selectedZone.isPickup && (
                <div style={{ marginTop: 12 }}>
                  <label htmlFor="zm-address" style={{ display: "block", fontSize: 12.5, fontWeight: 700, marginBottom: 6 }}>
                    Дэлгэрэнгүй хаяг (Хороо, байр, орц, тоот) *
                  </label>
                  <input
                    id="zm-address"
                    className="zm-input"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Ж: БГД 24-р хороо, Нарны гүүрний баруун урд 4б байр"
                    required
                  />
                </div>
              )}

              <div style={{ marginTop: 12 }}>
                <label htmlFor="zm-notes" style={{ display: "block", fontSize: 12.5, fontWeight: 700, marginBottom: 6 }}>
                  Нэмэлт тэмдэглэл (НӨАТ авах эсэх г.м.)
                </label>
                <textarea
                  id="zm-notes"
                  className="zm-input"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Хүргэх цаг, байгууллагын НӨАТ эсвэл нэмэлт хүсэлт..."
                />
              </div>
            </div>

            {/* 3. Payment Method */}
            <div className="zm-card">
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                <ShieldCheck size={18} color="#0b74d1" />
                <h2 style={{ margin: 0, fontSize: 17, fontWeight: 800 }}>3. Төлбөрийн хэлбэр</h2>
              </div>

              <div style={{ display: "grid", gap: 10 }}>
                <label
                  style={{
                    display: "block",
                    padding: 15,
                    borderRadius: 14,
                    border: `1.5px solid ${paymentMethod === "qpay_pending" ? "var(--cyan)" : "var(--border-light)"}`,
                    background: paymentMethod === "qpay_pending" ? "rgba(58,169,255,0.08)" : "var(--clean-white)",
                    cursor: "pointer",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="qpay_pending"
                      checked={paymentMethod === "qpay_pending"}
                      onChange={() => setPaymentMethod("qpay_pending")}
                    />
                    <strong>QPay / Дансаар шилжүүлэх (Захиалга бүртгүүлэх)</strong>
                  </div>
                  <p style={{ margin: "6px 0 0 24px", fontSize: 12.5, color: "var(--ink-muted)" }}>
                    {STORE_CONFIG.paymentPolicyNote}
                  </p>
                </label>

                <label
                  style={{
                    display: "block",
                    padding: 15,
                    borderRadius: 14,
                    border: `1.5px solid ${paymentMethod === "store_pickup_pay" ? "var(--cyan)" : "var(--border-light)"}`,
                    background: paymentMethod === "store_pickup_pay" ? "rgba(58,169,255,0.08)" : "var(--clean-white)",
                    cursor: "pointer",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="store_pickup_pay"
                      checked={paymentMethod === "store_pickup_pay"}
                      onChange={() => setPaymentMethod("store_pickup_pay")}
                    />
                    <strong>Zoom Store дэлгүүр дээр шалгаад төлөх</strong>
                  </div>
                  <p style={{ margin: "6px 0 0 24px", fontSize: 12.5, color: "var(--ink-muted)" }}>
                    {STORE_CONFIG.storeLocation.shortAddress} дээр барааг нөөцлөн хадгална.
                  </p>
                </label>
              </div>

              <div
                style={{
                  marginTop: 14,
                  padding: "11px 14px",
                  borderRadius: 12,
                  background: "var(--clean-white)",
                  fontSize: 12.5,
                  color: "var(--ink-body)",
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 8,
                }}
              >
                <Info size={16} color="#0b74d1" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>
                  Автомат QPay QR нэхэмжлэл болон eBarimt баримт нь erxes 3.0 админы{" "}
                  <strong>Settings → Payments → QPay</strong> болон <strong>Settings → POS / eBarimt</strong> тохиргоо
                  холбогдмогц идэвхжинэ. {STORE_CONFIG.vatPolicyNote}
                </span>
              </div>
            </div>

            {error && (
              <div
                style={{
                  padding: "12px 16px",
                  borderRadius: 12,
                  background: "#fef2f2",
                  border: "1px solid #fecaca",
                  color: "#b91c1c",
                  fontSize: 13.5,
                  fontWeight: 600,
                }}
              >
                {error}
              </div>
            )}
          </div>

          {/* Right Summary */}
          <div className="zm-card" style={{ position: "sticky", top: 96 }}>
            <h2 className="zm-display" style={{ margin: "0 0 16px", fontSize: 24 }}>
              Таны захиалга
            </h2>

            <div style={{ display: "grid", gap: 12, marginBottom: 16 }}>
              {cart.map((item) => (
                <div
                  key={`${item.productId}-${item.variantId || "base"}`}
                  style={{ display: "flex", gap: 12, alignItems: "center" }}
                >
                  <div
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: 10,
                      background: "var(--clean-white)",
                      border: "1px solid var(--border-light)",
                      padding: 5,
                      flexShrink: 0,
                    }}
                  >
                    <img src={item.image} alt={item.name} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13.5, fontWeight: 700, lineHeight: 1.35 }}>{item.name}</div>
                    <div style={{ fontSize: 12, color: "var(--ink-muted)" }}>
                      {item.quantity} ш × {formatMnt(item.price)}
                    </div>
                  </div>
                  <strong style={{ fontSize: 13.5 }}>{formatMnt(item.price * item.quantity)}</strong>
                </div>
              ))}
            </div>

            <div style={{ borderTop: "1px solid var(--border-light)", paddingTop: 14, display: "grid", gap: 8, fontSize: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "var(--ink-muted)" }}>Барааны дүн</span>
                <strong>{formatMnt(cartSubtotal)}</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "var(--ink-muted)" }}>Хүргэлт</span>
                <strong>{deliveryFee === 0 ? "Үнэгүй" : formatMnt(deliveryFee)}</strong>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  paddingTop: 12,
                  borderTop: "1px solid var(--border-light)",
                  fontSize: 19,
                  fontWeight: 800,
                }}
              >
                <span>Нийт төлөх</span>
                <span>{formatMnt(total)}</span>
              </div>
            </div>

            <button type="submit" className="zm-btn zm-btn-cyan" style={{ width: "100%", marginTop: 18 }}>
              <CheckCircle2 size={16} /> Захиалга илгээх
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
