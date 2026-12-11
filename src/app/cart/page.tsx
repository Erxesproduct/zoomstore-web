"use client";

import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, Truck } from "lucide-react";
import { useStore } from "@/lib/store-context";
import { STORE_CONFIG, calculateDeliveryFee, formatMnt } from "@/lib/store-config";

export default function CartPage() {
  const { cart, cartCount, cartSubtotal, updateCartQty, removeFromCart, clearCart } = useStore();
  const estimatedFee = calculateDeliveryFee("ub-city", cartSubtotal);
  const remainingForFree = Math.max(0, STORE_CONFIG.freeDeliveryThreshold - cartSubtotal);

  return (
    <section className="zm-section" style={{ paddingTop: 42 }}>
      <div className="zm-container">
        <div className="zm-section-head" style={{ marginBottom: 26 }}>
          <div>
            <div className="zm-eyebrow">SHOPPING BAG</div>
            <h1 className="zm-section-title" style={{ color: "var(--ink-dark)" }}>
              Таны сагс ({cartCount})
            </h1>
          </div>
          {cart.length > 0 && (
            <button type="button" onClick={clearCart} className="zm-btn zm-btn-light zm-btn-sm">
              Сагс хоослох
            </button>
          )}
        </div>

        {cart.length === 0 ? (
          <div className="zm-card" style={{ textAlign: "center", padding: "64px 24px" }}>
            <ShoppingBag size={42} color="var(--cyan)" style={{ margin: "0 auto 14px" }} />
            <h2 className="zm-display" style={{ margin: 0, fontSize: 28 }}>
              Таны сагс одоогоор хоосон байна
            </h2>
            <p style={{ color: "var(--ink-muted)", fontSize: 14, marginTop: 8 }}>
              DJI дрон, камер, гимбал болон студийн тоноглолуудаас сонгон сагсандаа нэмээрэй.
            </p>
            <div style={{ marginTop: 22 }}>
              <Link href="/products" className="zm-btn zm-btn-cyan">
                Бүтээгдэхүүн үзэх <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        ) : (
          <div className="zm-checkout-grid">
            <div style={{ display: "grid", gap: 14 }}>
              {cart.map((item) => (
                <div
                  key={`${item.productId}-${item.variantId || "base"}`}
                  className="zm-card"
                  style={{
                    padding: 18,
                    display: "grid",
                    gridTemplateColumns: "92px minmax(0, 1fr) auto",
                    gap: 16,
                    alignItems: "center",
                  }}
                >
                  <Link
                    href={`/products/${item.productId}`}
                    style={{
                      width: 92,
                      height: 92,
                      borderRadius: 14,
                      background: "var(--clean-white)",
                      border: "1px solid var(--border-light)",
                      padding: 8,
                    }}
                  >
                    <img src={item.image} alt={item.name} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                  </Link>

                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: "#0b74d1" }}>
                      {item.brandName} · SKU {item.sku}
                    </div>
                    <Link href={`/products/${item.productId}`} style={{ display: "block", fontSize: 15.5, fontWeight: 700, marginTop: 3 }}>
                      {item.name}
                    </Link>
                    {item.variantName && (
                      <div style={{ fontSize: 12.5, color: "var(--ink-muted)", marginTop: 2 }}>
                        Сонголт: {item.variantName}
                      </div>
                    )}
                    <div style={{ fontSize: 15, fontWeight: 800, marginTop: 8 }}>{formatMnt(item.price)}</div>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 10 }}>
                    <div
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 10,
                        border: "1px solid var(--border-light)",
                        borderRadius: 999,
                        padding: "5px 10px",
                        background: "var(--clean-white)",
                      }}
                    >
                      <button
                        type="button"
                        aria-label="Тоо багасгах"
                        onClick={() => updateCartQty(item.productId, item.quantity - 1, item.variantId)}
                        style={{ border: "none", background: "transparent", cursor: "pointer", display: "grid", placeItems: "center" }}
                      >
                        <Minus size={14} />
                      </button>
                      <span style={{ fontSize: 14, fontWeight: 800, minWidth: 20, textAlign: "center" }}>{item.quantity}</span>
                      <button
                        type="button"
                        aria-label="Тоо нэмэх"
                        onClick={() => updateCartQty(item.productId, item.quantity + 1, item.variantId)}
                        style={{ border: "none", background: "transparent", cursor: "pointer", display: "grid", placeItems: "center" }}
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.productId, item.variantId)}
                      style={{
                        border: "none",
                        background: "transparent",
                        color: "var(--ink-muted)",
                        fontSize: 12,
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 5,
                        cursor: "pointer",
                      }}
                    >
                      <Trash2 size={14} /> Устгах
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="zm-card" style={{ position: "sticky", top: 96 }}>
              <h2 className="zm-display" style={{ margin: "0 0 14px", fontSize: 24 }}>
                Захиалгын тооцоо
              </h2>

              <div
                style={{
                  padding: "11px 14px",
                  borderRadius: 12,
                  background: remainingForFree === 0 ? "rgba(22,163,74,0.09)" : "#eef6ff",
                  color: remainingForFree === 0 ? "#166534" : "#0b5cb0",
                  fontSize: 12.5,
                  fontWeight: 600,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: 16,
                }}
              >
                <Truck size={16} />
                {remainingForFree === 0
                  ? "УБ хот дотор ҮНЭГҮЙ хүргэлтийн болзол хангалаа."
                  : `Үнэгүй хүргэлт хүртэл ${formatMnt(remainingForFree)} дутуу байна (500,000₮+).`}
              </div>

              <div style={{ display: "grid", gap: 10, fontSize: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--ink-muted)" }}>Барааны дүн</span>
                  <strong>{formatMnt(cartSubtotal)}</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--ink-muted)" }}>Хүргэлт (УБ хот)</span>
                  <strong>{estimatedFee === 0 ? "Үнэгүй" : formatMnt(estimatedFee)}</strong>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    paddingTop: 12,
                    borderTop: "1px solid var(--border-light)",
                    fontSize: 18,
                    fontWeight: 800,
                  }}
                >
                  <span>Нийт</span>
                  <span>{formatMnt(cartSubtotal + estimatedFee)}</span>
                </div>
              </div>

              <Link href="/checkout" className="zm-btn zm-btn-cyan" style={{ width: "100%", marginTop: 18 }}>
                Захиалга баталгаажуулах <ArrowRight size={15} />
              </Link>
              <Link href="/products" className="zm-btn zm-btn-light" style={{ width: "100%", marginTop: 10 }}>
                Үргэлжлүүлэн үзэх
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
