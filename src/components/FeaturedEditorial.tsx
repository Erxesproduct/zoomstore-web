"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Eye, ShoppingBag } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatMnt } from "@/lib/store-config";
import { useStore } from "@/lib/store-context";

interface EditorialItem {
  product: Product;
  roleLabel: string;
  editorialNote: string;
}

interface FeaturedEditorialProps {
  lead: EditorialItem;
  wide: EditorialItem;
  pair: [EditorialItem, EditorialItem];
}

export function FeaturedEditorial({ lead, wide, pair }: FeaturedEditorialProps) {
  const { addToCart, openQuickView } = useStore();
  const [leadImg, setLeadImg] = useState(lead.product.images[0] || lead.product.thumbnail);

  const handleAdd = (p: Product) => {
    const avail = p.variants.find((v) => v.inStock);
    if (p.inStock) addToCart(p, 1, avail);
  };

  return (
    <section className="zm-section" style={{ background: "#ffffff" }}>
      <div className="zm-container">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 20,
            flexWrap: "wrap",
            marginBottom: 40,
          }}
        >
          <div style={{ maxWidth: 620 }}>
            <div className="zm-eyebrow">ISSUE 01 · FLAGSHIP HARDWARE</div>
            <h2
              className="zm-display"
              style={{
                margin: "10px 0 0",
                fontSize: "clamp(32px, 4.4vw, 54px)",
                fontWeight: 700,
                lineHeight: 1.02,
                letterSpacing: "-0.03em",
                color: "var(--ink-dark)",
              }}
            >
              Онцлох мэргэжлийн төхөөрөмжүүд.
            </h2>
          </div>
          <Link href="/products?brand=DJI" className="zm-link-more">
            Бүх DJI төхөөрөмж үзэх <ArrowRight size={15} />
          </Link>
        </div>

        {/* Asymmetric Magazine Spread */}
        <div className="zm-editorial-spread">
          {/* LEFT: Monumental Flagship Showcase */}
          <article className="zm-editorial-hero-card">
            <span
              className="zm-display"
              aria-hidden="true"
              style={{
                position: "absolute",
                top: 10,
                right: 22,
                fontSize: "clamp(72px, 9vw, 130px)",
                fontWeight: 700,
                lineHeight: 1,
                color: "rgba(12, 21, 34, 0.05)",
                pointerEvents: "none",
              }}
            >
              01
            </span>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap", position: "relative", zIndex: 2 }}>
              <span className="zm-pill" style={{ background: "var(--navy)", color: "var(--cyan-soft)" }}>
                {lead.roleLabel}
              </span>
              <span style={{ fontSize: 12, fontWeight: 700, color: lead.product.inStock ? "#15803d" : "#b91c1c" }}>
                {lead.product.inStock ? `Бэлэн (${lead.product.stock} ш)` : "Дууссан"}
              </span>
            </div>

            <Link
              href={`/products/${lead.product.id}`}
              style={{
                display: "grid",
                placeItems: "center",
                margin: "24px 0",
                minHeight: 300,
                position: "relative",
                zIndex: 2,
              }}
            >
              <img
                src={leadImg}
                alt={lead.product.name}
                style={{
                  maxHeight: 350,
                  width: "100%",
                  objectFit: "contain",
                  filter: "drop-shadow(0 22px 30px rgba(7, 17, 31, 0.16))",
                }}
              />
            </Link>

            {lead.product.images.length > 1 && (
              <div style={{ display: "flex", gap: 8, marginBottom: 20, position: "relative", zIndex: 2 }}>
                {lead.product.images.slice(0, 4).map((img, i) => (
                  <button
                    key={img + i}
                    type="button"
                    onClick={() => setLeadImg(img)}
                    aria-label={`${lead.product.name} өнцөг ${i + 1}`}
                    style={{
                      width: 54,
                      height: 54,
                      borderRadius: 12,
                      padding: 5,
                      background: "#ffffff",
                      border: `2px solid ${leadImg === img ? "var(--cyan)" : "var(--border-light)"}`,
                      cursor: "pointer",
                    }}
                  >
                    <img src={img} alt="" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                  </button>
                ))}
              </div>
            )}

            <div style={{ position: "relative", zIndex: 2 }}>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", color: "#0b74d1" }}>
                {lead.product.brandName} · SKU {lead.product.sku}
              </div>
              <Link href={`/products/${lead.product.id}`}>
                <h3 className="zm-display" style={{ margin: "6px 0 8px", fontSize: "clamp(24px, 2.6vw, 32px)", lineHeight: 1.12, color: "var(--ink-dark)" }}>
                  {lead.product.name}
                </h3>
              </Link>
              <p style={{ margin: "0 0 18px", fontSize: 14, color: "var(--ink-body)", lineHeight: 1.6 }}>
                {lead.editorialNote}
              </p>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 14, flexWrap: "wrap", paddingTop: 16, borderTop: "1px solid var(--border-light)" }}>
                <div>
                  <strong style={{ fontSize: 26, fontWeight: 800, color: "var(--ink-dark)", fontVariantNumeric: "tabular-nums" }}>
                    {formatMnt(lead.product.price)}
                  </strong>
                  {lead.product.compareAtPrice && (
                    <div style={{ fontSize: 12.5, color: "var(--ink-muted)", textDecoration: "line-through" }}>
                      {formatMnt(lead.product.compareAtPrice)}
                    </div>
                  )}
                </div>

                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <button
                    type="button"
                    disabled={!lead.product.inStock}
                    onClick={() => handleAdd(lead.product)}
                    className="zm-btn zm-btn-cyan zm-btn-sm"
                  >
                    <ShoppingBag size={14} /> Сагслах
                  </button>
                  <button
                    type="button"
                    onClick={() => openQuickView(lead.product)}
                    className="zm-btn zm-btn-light zm-btn-sm"
                  >
                    <Eye size={14} /> Харах
                  </button>
                </div>
              </div>
            </div>
          </article>

          {/* RIGHT: Staggered Editorial Stack */}
          <div className="zm-editorial-stack">
            {/* Wide Dark Horizontal Feature */}
            <article className="zm-editorial-wide-card">
              <Link
                href={`/products/${wide.product.id}`}
                style={{
                  background: "radial-gradient(circle at 50% 45%, #ffffff 28%, #dfe9f5 100%)",
                  borderRadius: 18,
                  padding: 16,
                  aspectRatio: "4 / 3",
                  display: "grid",
                  placeItems: "center",
                }}
              >
                <img
                  src={wide.product.thumbnail}
                  alt={wide.product.name}
                  loading="lazy"
                  style={{ width: "100%", height: "100%", objectFit: "contain" }}
                />
              </Link>

              <div>
                <span className="zm-pill" style={{ background: "rgba(58,169,255,0.16)", color: "var(--cyan-soft)", border: "1px solid var(--border-cyan)" }}>
                  {wide.roleLabel}
                </span>
                <Link href={`/products/${wide.product.id}`}>
                  <h3 className="zm-display" style={{ margin: "10px 0 6px", fontSize: 22, lineHeight: 1.18, color: "#ffffff" }}>
                    {wide.product.name}
                  </h3>
                </Link>
                <p style={{ margin: "0 0 14px", fontSize: 13, color: "var(--silver)", lineHeight: 1.55 }}>
                  {wide.editorialNote}
                </p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                  <strong style={{ fontSize: 20, fontWeight: 800, color: "#ffffff" }}>
                    {formatMnt(wide.product.price)}
                  </strong>
                  <button
                    type="button"
                    disabled={!wide.product.inStock}
                    onClick={() => handleAdd(wide.product)}
                    className="zm-btn zm-btn-cyan zm-btn-sm"
                  >
                    <ShoppingBag size={13} /> Сагслах
                  </button>
                </div>
              </div>
            </article>

            {/* Staggered Offset Pair */}
            <div className="zm-editorial-sub-pair">
              {pair.map((item, idx) => (
                <article
                  key={item.product.id}
                  className={`zm-card ${idx === 1 ? "zm-editorial-offset" : ""}`}
                  style={{
                    padding: 18,
                    borderRadius: 22,
                    background: idx === 0 ? "var(--clean-white)" : "#ffffff",
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 10.5, fontWeight: 800, letterSpacing: "0.1em", color: "#0b74d1" }}>
                      {item.roleLabel}
                    </span>
                    <span style={{ fontSize: 11, fontWeight: 700, color: item.product.inStock ? "#15803d" : "#b91c1c" }}>
                      {item.product.inStock ? "Бэлэн" : "Дууссан"}
                    </span>
                  </div>

                  <Link
                    href={`/products/${item.product.id}`}
                    style={{
                      aspectRatio: idx === 0 ? "4 / 3" : "1 / 1",
                      borderRadius: 16,
                      background: "#ffffff",
                      border: "1px solid var(--border-light)",
                      padding: 12,
                      display: "grid",
                      placeItems: "center",
                    }}
                  >
                    <img
                      src={item.product.thumbnail}
                      alt={item.product.name}
                      loading="lazy"
                      style={{ width: "100%", height: "100%", objectFit: "contain" }}
                    />
                  </Link>

                  <Link href={`/products/${item.product.id}`} style={{ fontSize: 15, fontWeight: 700, lineHeight: 1.32, color: "var(--ink-dark)" }}>
                    {item.product.name}
                  </Link>

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap", marginTop: "auto", paddingTop: 10, borderTop: "1px solid var(--border-light)" }}>
                    <strong style={{ fontSize: 17, fontWeight: 800 }}>{formatMnt(item.product.price)}</strong>
                    <button
                      type="button"
                      disabled={!item.product.inStock}
                      onClick={() => handleAdd(item.product)}
                      className="zm-btn zm-btn-dark zm-btn-sm"
                    >
                      <ShoppingBag size={12} /> Сагслах
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
