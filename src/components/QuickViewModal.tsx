"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ShoppingBag, X } from "lucide-react";
import { formatMnt } from "@/lib/store-config";
import { useStore } from "@/lib/store-context";

export function QuickViewModal() {
  const { quickViewProduct, closeQuickView, addToCart } = useStore();
  if (!quickViewProduct) return null;

  const firstAvail = quickViewProduct.variants.find((v) => v.inStock);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 120,
        background: "rgba(4, 10, 20, 0.76)",
        backdropFilter: "blur(8px)",
        display: "grid",
        placeItems: "center",
        padding: 16,
      }}
      onClick={closeQuickView}
    >
      <div
        className="zm-card"
        style={{
          maxWidth: 780,
          width: "100%",
          position: "relative",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: 24,
          alignItems: "center",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="zm-icon-btn zm-icon-btn-light"
          aria-label="Хаах"
          onClick={closeQuickView}
          style={{ position: "absolute", top: 14, right: 14 }}
        >
          <X size={16} />
        </button>

        <div style={{ aspectRatio: "1 / 1", borderRadius: 16, background: "#f3f6fa", padding: 18 }}>
          <img
            src={quickViewProduct.thumbnail}
            alt={quickViewProduct.name}
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        </div>

        <div>
          <div className="zm-eyebrow">{quickViewProduct.brandName} · SKU {quickViewProduct.sku}</div>
          <h2 className="zm-display" style={{ margin: "8px 0 10px", fontSize: 26, lineHeight: 1.15 }}>
            {quickViewProduct.name}
          </h2>
          <div style={{ fontSize: 24, fontWeight: 800, color: "var(--ink-dark)" }}>
            {formatMnt(quickViewProduct.price)}
          </div>
          {quickViewProduct.compareAtPrice && (
            <div style={{ fontSize: 13, color: "var(--ink-muted)", textDecoration: "line-through" }}>
              {formatMnt(quickViewProduct.compareAtPrice)}
            </div>
          )}
          <p style={{ fontSize: 13.5, color: "var(--ink-body)", lineHeight: 1.65, marginTop: 12 }}>
            {(quickViewProduct.description || "Zoom Store албан ёсны баталгаатай төхөөрөмж.").slice(0, 220)}
          </p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 18 }}>
            <button
              type="button"
              className="zm-btn zm-btn-cyan"
              disabled={!quickViewProduct.inStock}
              onClick={() => addToCart(quickViewProduct, 1, firstAvail)}
            >
              <ShoppingBag size={15} /> {quickViewProduct.inStock ? "Сагсанд нэмэх" : "Дууссан"}
            </button>
            <Link href={`/products/${quickViewProduct.id}`} className="zm-btn zm-btn-light" onClick={closeQuickView}>
              Дэлгэрэнгүй <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
