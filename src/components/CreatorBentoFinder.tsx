"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { CATALOG } from "@/lib/catalog";
import { formatMnt } from "@/lib/store-config";
import { useStore } from "@/lib/store-context";

interface BentoCategory {
  key: string;
  en: string;
  mn: string;
  spanClass: string;
  bg: string;
  dark: boolean;
  sampleProductId: number;
}

const BENTO_CATEGORIES: BentoCategory[] = [
  {
    key: "aerial",
    en: "AERIAL PHOTOGRAPHY",
    mn: "Агаарын зураг авалт",
    spanClass: "zm-bento-s5",
    bg: "linear-gradient(145deg, #07111f 0%, #152b47 100%)",
    dark: true,
    sampleProductId: 624261,
  },
  {
    key: "filmmaking",
    en: "PROFESSIONAL FILM",
    mn: "Кино & Продакшн",
    spanClass: "zm-bento-s4",
    bg: "linear-gradient(145deg, #111820 0%, #243347 100%)",
    dark: true,
    sampleProductId: 970495,
  },
  {
    key: "vlogging",
    en: "VLOGGING",
    mn: "Влог & Контент",
    spanClass: "zm-bento-s3",
    bg: "linear-gradient(145deg, #eef6ff 0%, #dcecff 100%)",
    dark: false,
    sampleProductId: 970488,
  },
  {
    key: "travel",
    en: "TRAVEL & ADVENTURE",
    mn: "Аялал & Адал явдал",
    spanClass: "zm-bento-s3",
    bg: "linear-gradient(145deg, #f5f7fa 0%, #e5ecf4 100%)",
    dark: false,
    sampleProductId: 799803,
  },
  {
    key: "action",
    en: "ACTION & SPORTS",
    mn: "Спорт & Экшн",
    spanClass: "zm-bento-s3",
    bg: "linear-gradient(145deg, #0b1628 0%, #1d3557 100%)",
    dark: true,
    sampleProductId: 970513,
  },
  {
    key: "studio",
    en: "STUDIO PHOTOGRAPHY",
    mn: "Студийн зураг авалт",
    spanClass: "zm-bento-s3",
    bg: "linear-gradient(145deg, #1c1510 0%, #3a2717 100%)",
    dark: true,
    sampleProductId: 328516,
  },
  {
    key: "podcast",
    en: "PODCAST & INTERVIEW",
    mn: "Подкаст & Ярилцлага",
    spanClass: "zm-bento-s3",
    bg: "linear-gradient(145deg, #f3f6fa 0%, #e1ecf8 100%)",
    dark: false,
    sampleProductId: 980444,
  },
];

export function CreatorBentoFinder() {
  const [selectedKey, setSelectedKey] = useState("aerial");
  const { addToCart } = useStore();

  const currentCat = BENTO_CATEGORIES.find((c) => c.key === selectedKey) || BENTO_CATEGORIES[0];

  const matching = useMemo(
    () => CATALOG.products.filter((p) => p.inStock && p.purposes.includes(selectedKey)),
    [selectedKey]
  );

  return (
    <section id="creator-finder" className="zm-section" style={{ background: "#ffffff" }}>
      <div className="zm-container">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 18,
            flexWrap: "wrap",
            marginBottom: 30,
          }}
        >
          <div>
            <div className="zm-eyebrow">CREATOR EQUIPMENT FINDER · BENTO STUDIO</div>
            <h2 className="zm-section-title" style={{ color: "var(--ink-dark)" }}>
              Чиглэлээ сонгоод тохирох хэрэгслээ ол.
            </h2>
          </div>
          <Link
            href={`/products?purpose=${encodeURIComponent(selectedKey)}`}
            className="zm-link-more"
          >
            {currentCat.mn}: бүх {matching.length} төхөөрөмж <ArrowRight size={15} />
          </Link>
        </div>

        {/* 7-Tile Interactive Bento Mosaic */}
        <div className="zm-bento-grid">
          {BENTO_CATEGORIES.map((tile) => {
            const active = tile.key === selectedKey;
            const count = CATALOG.products.filter((p) => p.inStock && p.purposes.includes(tile.key)).length;
            const sample =
              CATALOG.products.find((p) => p.id === tile.sampleProductId) ||
              CATALOG.products.find((p) => p.inStock && p.purposes.includes(tile.key));

            return (
              <button
                key={tile.key}
                type="button"
                className={`zm-bento-tile ${tile.spanClass}`}
                data-active={active ? "true" : "false"}
                onClick={() => setSelectedKey(tile.key)}
                style={{
                  background: tile.bg,
                  color: tile.dark ? "#ffffff" : "var(--ink-dark)",
                }}
              >
                <div style={{ position: "relative", zIndex: 2, maxWidth: "66%" }}>
                  <div
                    style={{
                      fontSize: 10,
                      fontWeight: 800,
                      letterSpacing: "0.14em",
                      color: tile.dark ? "var(--cyan-soft)" : "#0b74d1",
                    }}
                  >
                    {tile.en}
                  </div>
                  <div className="zm-display" style={{ fontSize: 19, fontWeight: 700, marginTop: 5, lineHeight: 1.18 }}>
                    {tile.mn}
                  </div>
                </div>

                <div
                  style={{
                    position: "relative",
                    zIndex: 2,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    fontSize: 11.5,
                    fontWeight: 700,
                    padding: "4px 10px",
                    borderRadius: 999,
                    width: "fit-content",
                    background: active
                      ? "var(--cyan)"
                      : tile.dark
                        ? "rgba(255,255,255,0.1)"
                        : "rgba(12,21,34,0.07)",
                    color: active ? "var(--navy-deep)" : tile.dark ? "#ffffff" : "var(--ink-dark)",
                  }}
                >
                  {count} бэлэн
                </div>

                {sample && (
                  <img
                    src={sample.thumbnail}
                    alt={sample.name}
                    loading="lazy"
                    style={{
                      position: "absolute",
                      right: 10,
                      bottom: 10,
                      width: "42%",
                      maxWidth: 132,
                      height: "76%",
                      objectFit: "contain",
                      opacity: tile.dark ? 0.92 : 0.96,
                      filter: "drop-shadow(0 12px 18px rgba(0,0,0,0.22))",
                      pointerEvents: "none",
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Live Matching Equipment Shelf */}
        <div
          style={{
            marginTop: 24,
            padding: 22,
            borderRadius: 24,
            background: "var(--clean-white)",
            border: "1px solid var(--border-light)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap", marginBottom: 16 }}>
            <div>
              <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.14em", color: "#0b74d1" }}>
                SELECTED SETUP · {currentCat.en}
              </span>
              <div style={{ fontSize: 17, fontWeight: 800, marginTop: 2 }}>
                {currentCat.mn} — Санал болгох бодит төхөөрөмжүүд
              </div>
            </div>
            <Link href={`/products?purpose=${encodeURIComponent(selectedKey)}`} className="zm-btn zm-btn-dark zm-btn-sm">
              Бүгдийг шүүж үзэх ({matching.length}) <ArrowRight size={14} />
            </Link>
          </div>

          <div className="zm-rail-track" style={{ paddingBottom: 6 }}>
            {matching.slice(0, 6).map((prod) => (
              <div
                key={prod.id}
                className="zm-card"
                style={{
                  flex: "0 0 268px",
                  scrollSnapAlign: "start",
                  padding: 14,
                  display: "flex",
                  gap: 12,
                  alignItems: "center",
                }}
              >
                <Link
                  href={`/products/${prod.id}`}
                  style={{
                    width: 78,
                    height: 78,
                    borderRadius: 12,
                    background: "var(--clean-white)",
                    padding: 6,
                    flexShrink: 0,
                  }}
                >
                  <img src={prod.thumbnail} alt={prod.name} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                </Link>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ fontSize: 10.5, fontWeight: 700, color: "#0b74d1" }}>{prod.brandName}</div>
                  <Link
                    href={`/products/${prod.id}`}
                    style={{
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                      fontSize: 13,
                      fontWeight: 700,
                      lineHeight: 1.32,
                      marginTop: 2,
                    }}
                  >
                    {prod.name}
                  </Link>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6, marginTop: 8 }}>
                    <strong style={{ fontSize: 13.5 }}>{formatMnt(prod.price)}</strong>
                    <button
                      type="button"
                      onClick={() => addToCart(prod, 1, prod.variants.find((v) => v.inStock))}
                      style={{
                        border: "none",
                        background: "var(--navy)",
                        color: "#ffffff",
                        borderRadius: 999,
                        padding: "5px 9px",
                        fontSize: 11,
                        fontWeight: 700,
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 4,
                        cursor: "pointer",
                      }}
                    >
                      <ShoppingBag size={11} /> Сагс
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
