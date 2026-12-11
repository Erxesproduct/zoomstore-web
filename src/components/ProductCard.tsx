"use client";

import React from "react";
import Link from "next/link";
import { Eye, Heart, ShoppingBag } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatMnt } from "@/lib/store-config";
import { useStore } from "@/lib/store-context";

interface ProductCardProps {
  product: Product;
  surface?: "light" | "dark";
}

export function ProductCard({ product, surface = "light" }: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted, openQuickView } = useStore();
  const isDark = surface === "dark";
  const wishlisted = isWishlisted(product.id);
  const hoverImage = product.images.length > 1 ? product.images[1] : null;
  const firstAvail = product.variants.find((v) => v.inStock);

  return (
    <article className="zm-product-card" data-surface={surface}>
      <div className="zm-product-media">
        <Link
          href={`/products/${product.id}`}
          style={{ display: "block", width: "100%", height: "100%", position: "relative" }}
        >
          <img
            src={product.thumbnail}
            alt={product.name}
            loading="lazy"
            className={`zm-product-img ${hoverImage ? "zm-product-img-has-hover" : ""}`}
          />
          {hoverImage && (
            <img
              src={hoverImage}
              alt={`${product.name} — нэмэлт өнцөг`}
              loading="lazy"
              className="zm-product-img-hover"
            />
          )}
        </Link>

        {/* Badges */}
        <div style={{ position: "absolute", top: 10, left: 10, display: "flex", flexDirection: "column", gap: 5, zIndex: 3 }}>
          {product.discountPercent > 0 && (
            <span className="zm-pill" style={{ background: "var(--amber)", color: "var(--navy-deep)" }}>
              -{product.discountPercent}%
            </span>
          )}
          {!product.inStock && (
            <span className="zm-pill" style={{ background: "rgba(7,17,31,0.85)", color: "#ffffff" }}>
              ДУУССАН
            </span>
          )}
        </div>

        {/* Actions */}
        <div style={{ position: "absolute", top: 10, right: 10, display: "flex", flexDirection: "column", gap: 6, zIndex: 3 }}>
          <button
            type="button"
            aria-label={wishlisted ? "Хадгалснаас хасах" : "Хадгалах"}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWishlist(product.id, product.name);
            }}
            style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              border: "1px solid rgba(12,21,34,0.12)",
              background: wishlisted ? "var(--cyan)" : "rgba(255,255,255,0.92)",
              color: wishlisted ? "#ffffff" : "var(--ink-dark)",
              display: "grid",
              placeItems: "center",
              cursor: "pointer",
            }}
          >
            <Heart size={13} fill={wishlisted ? "currentColor" : "none"} />
          </button>

          <button
            type="button"
            aria-label="Шуурхай харах"
            title="Шуурхай харах"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              openQuickView(product);
            }}
            style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              border: "1px solid rgba(12,21,34,0.12)",
              background: "rgba(255,255,255,0.92)",
              color: "var(--ink-dark)",
              display: "grid",
              placeItems: "center",
              cursor: "pointer",
            }}
          >
            <Eye size={13} />
          </button>
        </div>
      </div>

      <div className="zm-card-body">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 6,
            flexWrap: "wrap",
            fontSize: 10.5,
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: isDark ? "var(--cyan-soft)" : "#0b74d1",
          }}
        >
          <span>{product.brandName}</span>
          <span
            style={{
              textTransform: "none",
              letterSpacing: 0,
              fontSize: 10.5,
              color: product.inStock ? (isDark ? "#86efac" : "#15803d") : isDark ? "#fca5a5" : "#b91c1c",
            }}
          >
            {product.inStock ? "Бэлэн" : "Дууссан"}
          </span>
        </div>

        <Link
          href={`/products/${product.id}`}
          style={{
            fontSize: 14,
            fontWeight: 600,
            lineHeight: 1.35,
            color: isDark ? "#ffffff" : "var(--ink-dark)",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            minHeight: "2.7em",
          }}
        >
          {product.name}
        </Link>

        <div
          className="zm-card-footer"
          style={{
            marginTop: "auto",
            paddingTop: 12,
            borderTop: isDark ? "1px solid var(--border-dark)" : "1px solid var(--border-light)",
          }}
        >
          <div style={{ fontVariantNumeric: "tabular-nums", minWidth: 0 }}>
            <div
              className="zm-card-price"
              style={{
                fontWeight: 800,
                color: isDark ? "#ffffff" : "var(--ink-dark)",
                lineHeight: 1.15,
              }}
            >
              {product.price > 0 ? formatMnt(product.price) : "Үнэ лавлах"}
            </div>
            {product.compareAtPrice && (
              <div
                style={{
                  fontSize: 11.5,
                  color: isDark ? "rgba(196,205,215,0.55)" : "var(--ink-muted)",
                  textDecoration: "line-through",
                  marginTop: 2,
                }}
              >
                {formatMnt(product.compareAtPrice)}
              </div>
            )}
          </div>

          <button
            type="button"
            className="zm-card-add-btn"
            disabled={!product.inStock}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              if (product.inStock) addToCart(product, 1, firstAvail);
            }}
            style={{
              background: product.inStock
                ? isDark
                  ? "var(--cyan)"
                  : "var(--navy)"
                : "rgba(100,116,139,0.28)",
              color: "#ffffff",
              cursor: product.inStock ? "pointer" : "not-allowed",
            }}
          >
            <ShoppingBag size={12} />
            <span>{product.inStock ? "Сагслах" : "Дууссан"}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
