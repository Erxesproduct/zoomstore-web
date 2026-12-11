"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { CATALOG, CATEGORY_IDS } from "@/lib/catalog";
import { ProductCard } from "./ProductCard";

const RAIL_TABS = [
  { key: "all", label: "Бэлэн шилмэл", href: "/products?inStock=1" },
  { key: "dji", label: "DJI Төхөөрөмж", href: "/products?brand=DJI" },
  { key: "drone-acc", label: "Дроны кэйс & дагалдах", href: `/products?category=${CATEGORY_IDS.DJI_ACCESSORIES}` },
  { key: "camera", label: "Камер & Дуран", href: `/products?category=${CATEGORY_IDS.CAMERA_LENS_GEAR}` },
  { key: "studio", label: "Видео & Студийн гэрэл", href: "/products?world=studio" },
  { key: "sale", label: "Хямдралтай", href: "/products?sale=1" },
];

export function HorizontalProductRail() {
  const [activeTab, setActiveTab] = useState("all");
  const trackRef = useRef<HTMLDivElement | null>(null);

  const items = useMemo(() => {
    const inStock = CATALOG.products.filter((p) => p.inStock);
    if (activeTab === "dji") {
      return inStock.filter((p) => p.brandName.toUpperCase() === "DJI" || p.categoryIds.includes(CATEGORY_IDS.DJI_PRODUCTS)).slice(0, 14);
    }
    if (activeTab === "drone-acc") {
      return inStock
        .filter(
          (p) =>
            p.categoryIds.includes(CATEGORY_IDS.DJI_ACCESSORIES) ||
            p.categoryIds.includes(CATEGORY_IDS.DRONE_EXTRA) ||
            p.categoryIds.includes(CATEGORY_IDS.PROTECTIVE_CASES)
        )
        .slice(0, 14);
    }
    if (activeTab === "camera") {
      return inStock.filter((p) => p.worlds.includes("camera")).slice(0, 14);
    }
    if (activeTab === "studio") {
      return inStock.filter((p) => p.worlds.includes("studio")).slice(0, 14);
    }
    if (activeTab === "sale") {
      return CATALOG.products.filter((p) => p.discountPercent > 0).slice(0, 14);
    }
    return inStock.slice(0, 14);
  }, [activeTab]);

  const currentTab = RAIL_TABS.find((t) => t.key === activeTab) || RAIL_TABS[0];

  const scrollRail = (dir: -1 | 1) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: dir * 340, behavior: "smooth" });
  };

  return (
    <section className="zm-section" style={{ background: "var(--clean-white)", borderTop: "1px solid var(--border-light)" }}>
      <div className="zm-container">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 18,
            flexWrap: "wrap",
            marginBottom: 24,
          }}
        >
          <div>
            <div className="zm-eyebrow">CURATED CATALOG RAIL · HORIZONTAL EXPLORE</div>
            <h2 className="zm-section-title" style={{ color: "var(--ink-dark)" }}>
              Ангиллаар шуурхай гүйлгэж сонгох
            </h2>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <button
              type="button"
              onClick={() => scrollRail(-1)}
              className="zm-icon-btn zm-icon-btn-light"
              aria-label="Зүүн гүйлгэх"
            >
              <ChevronLeft size={17} />
            </button>
            <button
              type="button"
              onClick={() => scrollRail(1)}
              className="zm-icon-btn zm-icon-btn-light"
              aria-label="Баруун гүйлгэх"
            >
              <ChevronRight size={17} />
            </button>
            <Link href={currentTab.href} className="zm-btn zm-btn-dark zm-btn-sm">
              Бүгдийг үзэх <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* Category Selector Tabs */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 22 }}>
          {RAIL_TABS.map((tab) => {
            const active = tab.key === activeTab;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setActiveTab(tab.key);
                  if (trackRef.current) trackRef.current.scrollTo({ left: 0, behavior: "smooth" });
                }}
                style={{
                  padding: "9px 16px",
                  borderRadius: 999,
                  border: `1.5px solid ${active ? "var(--navy)" : "var(--border-light)"}`,
                  background: active ? "var(--navy)" : "#ffffff",
                  color: active ? "#ffffff" : "var(--ink-body)",
                  fontSize: 12.5,
                  fontWeight: 700,
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Horizontal Snap Rail */}
        <div ref={trackRef} className="zm-rail-track" role="region" aria-label="Бүтээгдэхүүний хэвтээ жагсаалт">
          {items.map((prod) => (
            <div key={prod.id} className="zm-rail-item">
              <ProductCard product={prod} surface="light" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
