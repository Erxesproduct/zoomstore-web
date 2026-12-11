"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Phone, Search, SlidersHorizontal, X } from "lucide-react";
import { CATALOG } from "@/lib/catalog";
import { STORE_CONFIG } from "@/lib/store-config";
import { ProductCard } from "./ProductCard";

const WORLD_LABELS: Record<string, string> = {
  drone: "World 01 · Drone & Aerial",
  camera: "World 02 · Camera & Creator",
  filmmaking: "World 03 · Filmmaking & Stabilization",
  studio: "World 04 · Studio & Lighting",
};

const PURPOSE_LABELS: Record<string, string> = {
  aerial: "Агаарын зураг авалт",
  vlogging: "Влог & Контент",
  filmmaking: "Кино & Видео продакшн",
  travel: "Аяллын контент",
  action: "Спорт ба экшн",
  studio: "Студийн зураг авалт",
  podcast: "Подкаст ба ярилцлага",
};

export function CatalogBrowser() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Single source of truth: read URL searchParams directly
  const selectedCategory = searchParams.get("category") ? Number(searchParams.get("category")) : null;
  const selectedBrand = searchParams.get("brand") || "";
  const selectedWorld = searchParams.get("world") || "";
  const selectedPurpose = searchParams.get("purpose") || "";
  const saleOnly = searchParams.get("sale") === "1";
  const inStockOnly = searchParams.get("inStock") === "1";
  const query = searchParams.get("q") || "";
  const sort = searchParams.get("sort") || "featured";

  const updateQuery = (updates: Record<string, string | null>) => {
    const next = new URLSearchParams(searchParams.toString());
    for (const [key, val] of Object.entries(updates)) {
      if (val === null || val === "") next.delete(key);
      else next.set(key, val);
    }
    const qs = next.toString();
    router.replace(qs ? `/products?${qs}` : "/products", { scroll: false });
  };

  let activeCategoryObj: { name: string; id: number } | null = null;
  if (selectedCategory) {
    for (const cat of CATALOG.categories) {
      if (cat.id === selectedCategory) {
        activeCategoryObj = { name: cat.name, id: cat.id };
        break;
      }
      const ch = cat.children.find((c) => c.id === selectedCategory);
      if (ch) {
        activeCategoryObj = { name: ch.name, id: ch.id };
        break;
      }
    }
  }

  const isBenroSelected = selectedBrand.toUpperCase() === "BENRO";

  const filtered = useMemo(() => {
    let list = CATALOG.products;

    if (selectedCategory) {
      list = list.filter((p) => p.categoryIds.includes(selectedCategory));
    }
    if (selectedBrand) {
      const bLow = selectedBrand.toLowerCase();
      list = list.filter(
        (p) =>
          p.brandName.toLowerCase() === bLow ||
          (bLow === "dji" && p.categoryIds.includes(228062)) ||
          (bLow === "benro" && /\bbenro\b/i.test(`${p.name} ${p.description}`))
      );
    }
    if (selectedWorld) {
      list = list.filter((p) => p.worlds.includes(selectedWorld));
    }
    if (selectedPurpose) {
      list = list.filter((p) => p.purposes.includes(selectedPurpose));
    }
    if (saleOnly) {
      list = list.filter((p) => p.discountPercent > 0);
    }
    if (inStockOnly) {
      list = list.filter((p) => p.inStock);
    }
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter((p) => `${p.name} ${p.brandName} ${p.sku} ${p.description}`.toLowerCase().includes(q));
    }

    const sorted = [...list];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    else if (sort === "newest") sorted.sort((a, b) => b.id - a.id);
    else {
      sorted.sort((a, b) => {
        if (a.inStock !== b.inStock) return a.inStock ? -1 : 1;
        if (a.isBestseller !== b.isBestseller) return a.isBestseller ? -1 : 1;
        return b.id - a.id;
      });
    }
    return sorted;
  }, [selectedCategory, selectedBrand, selectedWorld, selectedPurpose, saleOnly, inStockOnly, query, sort]);

  const activeBrands = CATALOG.brands.filter((b) => b.count > 0);

  const headingTitle = activeCategoryObj
    ? activeCategoryObj.name
    : selectedBrand
      ? `${selectedBrand} Брэндийн төхөөрөмжүүд`
      : selectedWorld
        ? WORLD_LABELS[selectedWorld] || "Бүтээгдэхүүн"
        : selectedPurpose
          ? PURPOSE_LABELS[selectedPurpose] || "Бүтээгдэхүүн"
          : saleOnly
            ? "Хямдралтай төхөөрөмжүүд"
            : "Бүх бүтээгдэхүүн";

  const hasFilters = Boolean(
    selectedCategory || selectedBrand || selectedWorld || selectedPurpose || saleOnly || inStockOnly || query.trim()
  );

  return (
    <section className="zm-section" style={{ paddingTop: 42 }}>
      <div className="zm-container">
        <div className="zm-section-head" style={{ marginBottom: 24 }}>
          <div>
            <div className="zm-eyebrow">
              <SlidersHorizontal size={13} />
              <span>ZOOM STORE CATALOG · {filtered.length} бүтээгдэхүүн</span>
            </div>
            <h1 className="zm-section-title" style={{ color: "var(--ink-dark)" }}>
              {headingTitle}
            </h1>
          </div>

          {hasFilters && (
            <button
              type="button"
              onClick={() => router.replace("/products", { scroll: false })}
              className="zm-btn zm-btn-light zm-btn-sm"
            >
              <X size={14} /> Шүүлтүүр цэвэрлэх
            </button>
          )}
        </div>

        {/* Filter Controls */}
        <div className="zm-card" style={{ padding: 18, marginBottom: 26 }}>
          <div className="zm-filter-top-row">
            <div style={{ position: "relative" }}>
              <Search
                size={16}
                color="var(--ink-muted)"
                style={{ position: "absolute", left: 13, top: "50%", transform: "translateY(-50%)" }}
              />
              <input
                className="zm-input"
                style={{ paddingLeft: 38 }}
                value={query}
                onChange={(e) => updateQuery({ q: e.target.value || null })}
                placeholder="Нэр, брэнд, DJI загвараар хайх..."
              />
            </div>

            <select
              className="zm-input"
              aria-label="Ангилал"
              value={selectedCategory ? String(selectedCategory) : ""}
              onChange={(e) => updateQuery({ category: e.target.value || null, brand: null, world: null })}
            >
              <option value="">Бүх ангилал ({CATALOG.stats.totalProducts})</option>
              {CATALOG.categories.map((cat) => (
                <React.Fragment key={cat.id}>
                  <option value={cat.id}>
                    {cat.name} ({cat.count})
                  </option>
                  {cat.children.map((ch) => (
                    <option key={ch.id} value={ch.id}>
                      &nbsp;&nbsp;— {ch.name} ({ch.count})
                    </option>
                  ))}
                </React.Fragment>
              ))}
            </select>

            <select
              className="zm-input"
              aria-label="Эрэмбэлэх"
              value={sort}
              onChange={(e) => updateQuery({ sort: e.target.value })}
            >
              <option value="featured">Онцлох &amp; Бэлэн</option>
              <option value="newest">Шинээр нэмэгдсэн</option>
              <option value="price-asc">Үнэ: Бага → Их</option>
              <option value="price-desc">Үнэ: Их → Бага</option>
            </select>

            <div style={{ display: "flex", gap: 8 }}>
              <button
                type="button"
                onClick={() => updateQuery({ inStock: inStockOnly ? null : "1" })}
                className={inStockOnly ? "zm-btn zm-btn-cyan zm-btn-sm" : "zm-btn zm-btn-light zm-btn-sm"}
              >
                Бэлэн ({CATALOG.stats.inStockProducts})
              </button>
              <button
                type="button"
                onClick={() => updateQuery({ sale: saleOnly ? null : "1" })}
                className={saleOnly ? "zm-btn zm-btn-amber zm-btn-sm" : "zm-btn zm-btn-light zm-btn-sm"}
              >
                Хямдрал ({CATALOG.stats.saleProducts})
              </button>
            </div>
          </div>

          {/* Quick Brand Pills */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 14 }}>
            <button
              type="button"
              onClick={() => updateQuery({ brand: null })}
              style={{
                padding: "6px 12px",
                borderRadius: 999,
                border: `1px solid ${!selectedBrand ? "var(--cyan)" : "var(--border-light)"}`,
                background: !selectedBrand ? "rgba(58,169,255,0.12)" : "var(--clean-white)",
                color: !selectedBrand ? "#0b63b8" : "var(--ink-body)",
                fontSize: 12,
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Бүх брэнд
            </button>
            {activeBrands.map((b) => {
              const active = selectedBrand.toLowerCase() === b.name.toLowerCase();
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => updateQuery({ brand: active ? null : b.name, category: null, world: null })}
                  style={{
                    padding: "6px 12px",
                    borderRadius: 999,
                    border: `1px solid ${active ? "var(--cyan)" : "var(--border-light)"}`,
                    background: active ? "var(--navy)" : "var(--clean-white)",
                    color: active ? "#ffffff" : "var(--ink-body)",
                    fontSize: 12,
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  {b.name} ({b.count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Honest BENRO Partner Notice (no fabricated SKUs when online count is 0) */}
        {isBenroSelected && filtered.length === 0 ? (
          <div className="zm-card" style={{ padding: 32 }}>
            <div className="zm-eyebrow">AUTHORIZED PARTNER · BENRO</div>
            <h2 className="zm-display" style={{ margin: "8px 0 10px", fontSize: 28 }}>
              Zoom Store — BENRO брэндийн албан ёсны борлуулагч
            </h2>
            <p style={{ color: "var(--ink-body)", fontSize: 14.5, lineHeight: 1.7, maxWidth: 680 }}>
              Одоогийн байдлаар онлайн каталог дээр BENRO-ийн нөөц шинэчлэгдэж байна. BENRO tripod, видео хөл,
              монопод болон камерын цүнхний дэлгүүр дээрх бэлэн нөөцийг манай борлуулалтын зөвлөхөөс шууд лавлана уу.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 18 }}>
              <a href={`tel:${STORE_CONFIG.phone}`} className="zm-btn zm-btn-cyan">
                <Phone size={15} /> {STORE_CONFIG.phone} руу залгах
              </a>
              <Link href="/products?world=studio" className="zm-btn zm-btn-dark">
                Бэлэн студи &amp; гэрэлтүүлэг үзэх ({CATALOG.stats.studioWorldCount})
              </Link>
            </div>
          </div>
        ) : filtered.length === 0 ? (
          <div className="zm-card" style={{ textAlign: "center", padding: "56px 24px" }}>
            <h2 className="zm-display" style={{ margin: 0, fontSize: 24 }}>
              Тохирох бүтээгдэхүүн олдсонгүй
            </h2>
            <p style={{ color: "var(--ink-muted)", fontSize: 14, marginTop: 8 }}>
              Хайлтын үг эсвэл шүүлтүүрээ өөрчлөөд дахин үзнэ үү.
            </p>
            <button
              type="button"
              onClick={() => router.replace("/products", { scroll: false })}
              className="zm-btn zm-btn-dark"
              style={{ marginTop: 16 }}
            >
              Бүх {CATALOG.stats.totalProducts} бүтээгдэхүүн харах
            </button>
          </div>
        ) : (
          <div className="zm-grid-4">
            {filtered.map((prod) => (
              <ProductCard key={prod.id} product={prod} surface="light" />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
