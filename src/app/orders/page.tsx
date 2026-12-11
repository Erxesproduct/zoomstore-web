"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2, Package, Printer, Receipt } from "lucide-react";
import { useStore } from "@/lib/store-context";
import { STORE_CONFIG, formatMnt } from "@/lib/store-config";

function OrdersContent() {
  const searchParams = useSearchParams();
  const highlightId = searchParams.get("new");
  const { orders } = useStore();
  const activeSteps = STORE_CONFIG.orderStatuses.filter((s) => s.step > 0);

  return (
    <section className="zm-section" style={{ paddingTop: 42 }}>
      <div className="zm-container">
        <div className="zm-section-head" style={{ marginBottom: 26 }}>
          <div>
            <div className="zm-eyebrow">ORDERS &amp; RECEIPTS</div>
            <h1 className="zm-section-title" style={{ color: "var(--ink-dark)" }}>
              Миний захиалгууд
            </h1>
          </div>
          <Link href="/products" className="zm-btn zm-btn-dark zm-btn-sm no-print">
            Шинэ захиалга хийх <ArrowRight size={14} />
          </Link>
        </div>

        {orders.length === 0 ? (
          <div className="zm-card" style={{ textAlign: "center", padding: "64px 24px" }}>
            <Package size={42} color="var(--cyan)" style={{ margin: "0 auto 14px" }} />
            <h2 className="zm-display" style={{ margin: 0, fontSize: 28 }}>
              Одоогоор бүртгэлтэй захиалга алга байна
            </h2>
            <p style={{ color: "var(--ink-muted)", fontSize: 14, marginTop: 8 }}>
              Захиалга хийсний дараа таны захиалгын дугаар, төлөвийн шат болон хэвлэх баримт энд харагдана.
            </p>
            <div style={{ marginTop: 22 }}>
              <Link href="/products" className="zm-btn zm-btn-cyan">
                Бүтээгдэхүүн үзэх <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        ) : (
          <div style={{ display: "grid", gap: 22 }}>
            {orders.map((order) => {
              const isNew = highlightId === order.orderNumber;
              const currentDef =
                STORE_CONFIG.orderStatuses.find((s) => s.key === order.status) ||
                STORE_CONFIG.orderStatuses[0];

              return (
                <article
                  key={order.orderNumber}
                  className="zm-card"
                  style={{
                    borderColor: isNew ? "var(--cyan)" : "var(--border-light)",
                  }}
                >
                  {isNew && (
                    <div
                      style={{
                        padding: "10px 14px",
                        borderRadius: 12,
                        background: "rgba(22,163,74,0.1)",
                        color: "#166534",
                        fontSize: 13.5,
                        fontWeight: 700,
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        marginBottom: 18,
                      }}
                    >
                      <CheckCircle2 size={17} />
                      Захиалга #{order.orderNumber} амжилттай бүртгэгдлээ! Доор таны захиалгын баримт харагдаж байна.
                    </div>
                  )}

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      gap: 16,
                      flexWrap: "wrap",
                      paddingBottom: 18,
                      borderBottom: "1px solid var(--border-light)",
                    }}
                  >
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <Receipt size={17} color="#0b74d1" />
                        <span style={{ fontSize: 12, fontWeight: 700, color: "#0b74d1", letterSpacing: "0.1em" }}>
                          ЗАХИАЛГЫН БАРИМТ
                        </span>
                      </div>
                      <h2 className="zm-display" style={{ margin: "4px 0 0", fontSize: 28 }}>
                        #{order.orderNumber}
                      </h2>
                      <div style={{ fontSize: 12.5, color: "var(--ink-muted)", marginTop: 4 }}>
                        Огноо: {new Date(order.createdAt).toLocaleString("mn-MN")} ·{" "}
                        {order.paymentMethod === "qpay_pending"
                          ? "QPay / Шилжүүлэг хүлээгдэж байна"
                          : "Дэлгүүр дээр шалгаад төлөх"}
                      </div>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <span
                        className="zm-pill"
                        style={{
                          background: "rgba(58,169,255,0.14)",
                          color: "#0b5cb0",
                          padding: "7px 14px",
                          fontSize: 12,
                        }}
                      >
                        {currentDef.label}
                      </span>
                      <button
                        type="button"
                        onClick={() => window.print()}
                        className="zm-btn zm-btn-light zm-btn-sm no-print"
                      >
                        <Printer size={14} /> Хэвлэх
                      </button>
                    </div>
                  </div>

                  {/* 5-step Order Status Stepper */}
                  <div style={{ margin: "20px 0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 10 }}>
                    {activeSteps.map((st) => {
                      const reached = currentDef.step >= st.step;
                      return (
                        <div
                          key={st.key}
                          style={{
                            padding: "11px 13px",
                            borderRadius: 12,
                            background: reached ? "rgba(58,169,255,0.11)" : "var(--clean-white)",
                            border: `1px solid ${reached ? "var(--border-cyan)" : "var(--border-light)"}`,
                          }}
                        >
                          <div style={{ fontSize: 10.5, fontWeight: 800, color: reached ? "#0b63b8" : "var(--ink-muted)" }}>
                            ШАТ 0{st.step}
                          </div>
                          <div style={{ fontSize: 13, fontWeight: 700, marginTop: 2, color: reached ? "var(--ink-dark)" : "var(--ink-muted)" }}>
                            {st.label}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Items & Totals */}
                  <div className="zm-checkout-grid" style={{ gap: 22 }}>
                    <div style={{ display: "grid", gap: 10 }}>
                      {order.items.map((item) => (
                        <div
                          key={`${item.productId}-${item.variantId || "base"}`}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 12,
                            padding: 10,
                            borderRadius: 12,
                            background: "var(--clean-white)",
                          }}
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            style={{ width: 52, height: 52, objectFit: "contain", borderRadius: 8, background: "#fff", padding: 4 }}
                          />
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ fontSize: 13.5, fontWeight: 700 }}>{item.name}</div>
                            <div style={{ fontSize: 12, color: "var(--ink-muted)" }}>
                              {item.quantity} ш × {formatMnt(item.price)}
                              {item.variantName ? ` · ${item.variantName}` : ""}
                            </div>
                          </div>
                          <strong style={{ fontSize: 14 }}>{formatMnt(item.price * item.quantity)}</strong>
                        </div>
                      ))}
                    </div>

                    <div
                      style={{
                        padding: 16,
                        borderRadius: 14,
                        background: "var(--clean-white)",
                        border: "1px solid var(--border-light)",
                        fontSize: 13.5,
                        display: "grid",
                        gap: 8,
                      }}
                    >
                      <div>
                        <span style={{ color: "var(--ink-muted)" }}>Хүлээн авагч: </span>
                        <strong>{order.customer.name}</strong> ({order.customer.phone})
                      </div>
                      <div>
                        <span style={{ color: "var(--ink-muted)" }}>Хүргэлтийн бүс: </span>
                        <strong>{order.deliveryZoneName}</strong>
                      </div>
                      <div>
                        <span style={{ color: "var(--ink-muted)" }}>Хаяг: </span>
                        {order.customer.district ? `${order.customer.district}, ` : ""}
                        {order.customer.address}
                      </div>
                      <div style={{ marginTop: 8, paddingTop: 10, borderTop: "1px solid var(--border-light)", display: "grid", gap: 6 }}>
                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                          <span style={{ color: "var(--ink-muted)" }}>Барааны дүн</span>
                          <span>{formatMnt(order.subtotal)}</span>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                          <span style={{ color: "var(--ink-muted)" }}>Хүргэлтийн төлбөр</span>
                          <span>{order.deliveryFee === 0 ? "Үнэгүй" : formatMnt(order.deliveryFee)}</span>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 17, fontWeight: 800 }}>
                          <span>Нийт дүн</span>
                          <span>{formatMnt(order.total)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export default function OrdersPage() {
  return (
    <Suspense fallback={<div className="zm-container zm-section">Захиалгын мэдээллийг ачаалж байна...</div>}>
      <OrdersContent />
    </Suspense>
  );
}
