"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  ExternalLink,
  Heart,
  Minus,
  Play,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Truck,
  X,
} from "lucide-react";
import type { Product, ProductVariant } from "@/lib/types";
import { STORE_CONFIG, formatMnt } from "@/lib/store-config";
import { useStore } from "@/lib/store-context";
import { ProductCard } from "./ProductCard";

interface ProductDetailClientProps {
  product: Product;
  related: Product[];
}

export function ProductDetailClient({ product, related }: ProductDetailClientProps) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [selectedImg, setSelectedImg] = useState(product.images[0] || product.thumbnail);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | undefined>(
    product.variants.find((v) => v.inStock) || product.variants[0]
  );
  const [qty, setQty] = useState(1);
  const [zoomOpen, setZoomOpen] = useState(false);

  const wishlisted = isWishlisted(product.id);
  const effectivePrice = selectedVariant ? selectedVariant.price : product.price;
  const effectiveInStock = selectedVariant ? selectedVariant.inStock : product.inStock;
  const maxStock = selectedVariant ? Math.max(1, selectedVariant.stock) : Math.max(1, product.stock);

  return (
    <section className="zm-section" style={{ paddingTop: 34 }}>
      <div className="zm-container">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", fontSize: 12.5, color: "var(--ink-muted)", marginBottom: 22 }}
        >
          <Link href="/">Нүүр</Link>
          <ChevronRight size={13} />
          <Link href="/products">Бүтээгдэхүүн</Link>
          <ChevronRight size={13} />
          <span style={{ color: "var(--ink-dark)", fontWeight: 600 }}>{product.name}</span>
        </nav>

        <div className="zm-pdp-grid">
          {/* Left: Gallery */}
          <div>
            <button
              type="button"
              onClick={() => setZoomOpen(true)}
              aria-label="Зураг томруулах"
              style={{
                width: "100%",
                aspectRatio: "1 / 1",
                borderRadius: 24,
                background: "#ffffff",
                border: "1px solid var(--border-light)",
                padding: 24,
                cursor: "zoom-in",
                display: "grid",
                placeItems: "center",
                boxShadow: "var(--shadow-soft)",
              }}
            >
              <img
                src={selectedImg}
                alt={product.name}
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
            </button>

            {product.images.length > 1 && (
              <div style={{ display: "flex", gap: 10, marginTop: 14, flexWrap: "wrap" }}>
                {product.images.map((img, i) => (
                  <button
                    key={img + i}
                    type="button"
                    onClick={() => setSelectedImg(img)}
                    style={{
                      width: 72,
                      height: 72,
                      borderRadius: 12,
                      padding: 6,
                      background: "#ffffff",
                      border: `2px solid ${selectedImg === img ? "var(--cyan)" : "var(--border-light)"}`,
                      cursor: "pointer",
                    }}
                  >
                    <img src={img} alt={`${product.name} ${i + 1}`} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Info & Purchase */}
          <div className="zm-card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
              <span className="zm-eyebrow">
                {product.brandName} · SKU {product.sku}
              </span>
              <span
                className="zm-pill"
                style={{
                  background: effectiveInStock ? "rgba(22,163,74,0.12)" : "rgba(185,28,28,0.12)",
                  color: effectiveInStock ? "#166534" : "#b91c1c",
                }}
              >
                {effectiveInStock ? `Бэлэн (${selectedVariant ? selectedVariant.stock : product.stock} ш)` : "Дууссан"}
              </span>
            </div>

            <h1 className="zm-display" style={{ margin: "10px 0 12px", fontSize: "clamp(24px, 3vw, 34px)", lineHeight: 1.15 }}>
              {product.name}
            </h1>

            <div style={{ display: "flex", alignItems: "baseline", gap: 12, flexWrap: "wrap" }}>
              <strong style={{ fontSize: 30, fontWeight: 800, color: "var(--ink-dark)", fontVariantNumeric: "tabular-nums" }}>
                {effectivePrice > 0 ? formatMnt(effectivePrice) : "Үнэ лавлах"}
              </strong>
              {product.compareAtPrice && (
                <span style={{ fontSize: 16, color: "var(--ink-muted)", textDecoration: "line-through" }}>
                  {formatMnt(product.compareAtPrice)}
                </span>
              )}
              {product.discountPercent > 0 && (
                <span className="zm-pill" style={{ background: "var(--amber)", color: "var(--navy-deep)" }}>
                  -{product.discountPercent}%
                </span>
              )}
            </div>

            {/* Variants */}
            {product.variants.length > 0 && (
              <div style={{ marginTop: 18 }}>
                <div style={{ fontSize: 12.5, fontWeight: 700, marginBottom: 8 }}>
                  {product.variants[0].optionTitle || "Сонголт"}:
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {product.variants.map((v) => {
                    const active = selectedVariant?.id === v.id;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        disabled={!v.inStock}
                        onClick={() => setSelectedVariant(v)}
                        style={{
                          padding: "8px 14px",
                          borderRadius: 10,
                          border: `1.5px solid ${active ? "var(--cyan)" : "var(--border-light)"}`,
                          background: active ? "rgba(58,169,255,0.12)" : "#ffffff",
                          color: v.inStock ? "var(--ink-dark)" : "var(--ink-muted)",
                          opacity: v.inStock ? 1 : 0.55,
                          fontSize: 13,
                          fontWeight: 700,
                          cursor: v.inStock ? "pointer" : "not-allowed",
                        }}
                      >
                        {v.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity & Add to Cart */}
            <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap", marginTop: 22 }}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 14,
                  border: "1.5px solid var(--border-light)",
                  borderRadius: 999,
                  padding: "9px 14px",
                  background: "var(--clean-white)",
                }}
              >
                <button
                  type="button"
                  aria-label="Тоо хасах"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  style={{ border: "none", background: "transparent", cursor: "pointer", display: "grid", placeItems: "center" }}
                >
                  <Minus size={15} />
                </button>
                <span style={{ fontSize: 15, fontWeight: 800, minWidth: 20, textAlign: "center" }}>{qty}</span>
                <button
                  type="button"
                  aria-label="Тоо нэмэх"
                  onClick={() => setQty((q) => Math.min(maxStock, q + 1))}
                  style={{ border: "none", background: "transparent", cursor: "pointer", display: "grid", placeItems: "center" }}
                >
                  <Plus size={15} />
                </button>
              </div>

              <button
                type="button"
                disabled={!effectiveInStock}
                onClick={() => addToCart(product, qty, selectedVariant)}
                className="zm-btn zm-btn-cyan"
                style={{ flex: "1 1 200px" }}
              >
                <ShoppingBag size={16} />
                {effectiveInStock ? "Сагсанд нэмэх" : "Одоогоор дууссан"}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id, product.name)}
                className="zm-icon-btn zm-icon-btn-light"
                aria-label="Хадгалах"
                style={{
                  width: 44,
                  height: 44,
                  background: wishlisted ? "var(--cyan)" : "#ffffff",
                  color: wishlisted ? "#ffffff" : "var(--ink-dark)",
                }}
              >
                <Heart size={17} fill={wishlisted ? "currentColor" : "none"} />
              </button>
            </div>

            {product.videoUrl && (
              <div style={{ marginTop: 14 }}>
                <a
                  href={product.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="zm-btn zm-btn-light zm-btn-sm"
                >
                  <Play size={13} fill="currentColor" /> Бүтээгдэхүүний видео үзэх <ExternalLink size={12} />
                </a>
              </div>
            )}

            {/* Verified Delivery, Return & VAT Policies */}
            <div
              style={{
                marginTop: 22,
                paddingTop: 18,
                borderTop: "1px solid var(--border-light)",
                display: "grid",
                gap: 10,
                fontSize: 13,
                color: "var(--ink-body)",
              }}
            >
              <div style={{ display: "flex", alignItems: "flex-start", gap: 9 }}>
                <Truck size={16} color="#0b74d1" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>
                  УБ хот дотор <strong>10,000₮</strong> · <strong>500,000₮+ ҮНЭГҮЙ хүргэлт</strong> (24–48 цаг).
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 9 }}>
                <RotateCcw size={16} color="#0b74d1" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>Хүргэлт хүлээж авснаас хойш 24 цагийн дотор дэлгүүр дээр буцаах / солих боломжтой.</span>
              </div>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 9 }}>
                <ShieldCheck size={16} color="#0b74d1" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>{STORE_CONFIG.vatPolicyNote}</span>
              </div>
            </div>

            {/* Description */}
            {product.description && (
              <div style={{ marginTop: 22, paddingTop: 18, borderTop: "1px solid var(--border-light)" }}>
                <h2 style={{ margin: "0 0 8px", fontSize: 15, fontWeight: 800 }}>Тайлбар &amp; Мэдээлэл</h2>
                <p style={{ margin: 0, fontSize: 14, color: "var(--ink-body)", lineHeight: 1.72, whiteSpace: "pre-line" }}>
                  {product.description}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div style={{ marginTop: 64 }}>
            <div className="zm-section-head">
              <div>
                <div className="zm-eyebrow">RECOMMENDED GEAR</div>
                <h2 className="zm-section-title" style={{ color: "var(--ink-dark)" }}>
                  Төстэй төхөөрөмжүүд
                </h2>
              </div>
            </div>
            <div className="zm-grid-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} surface="light" />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Image Zoom Lightbox */}
      {zoomOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 130,
            background: "rgba(4,10,20,0.88)",
            display: "grid",
            placeItems: "center",
            padding: 20,
          }}
          onClick={() => setZoomOpen(false)}
        >
          <button
            type="button"
            className="zm-icon-btn"
            aria-label="Хаах"
            onClick={() => setZoomOpen(false)}
            style={{ position: "absolute", top: 20, right: 20 }}
          >
            <X size={18} />
          </button>
          <img
            src={selectedImg}
            alt={product.name}
            style={{ maxWidth: "92vw", maxHeight: "88vh", objectFit: "contain", borderRadius: 16, background: "#fff", padding: 14 }}
          />
        </div>
      )}
    </section>
  );
}
