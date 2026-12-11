"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { CATALOG } from "@/lib/catalog";
import { formatMnt } from "@/lib/store-config";
import { useStore } from "@/lib/store-context";

const QUICK_TERMS = ["DJI", "Osmo Pocket", "RS 4", "Avata", "Mic", "Godox", "Smoke"];

export function SearchOverlay() {
  const { isSearchOpen, closeSearch } = useStore();
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CATALOG.products.filter((p) => p.inStock).slice(0, 6);
    return CATALOG.products
      .filter((p) => `${p.name} ${p.brandName} ${p.sku} ${p.description}`.toLowerCase().includes(q))
      .slice(0, 8);
  }, [query]);

  if (!isSearchOpen) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 120,
        background: "rgba(4, 10, 20, 0.76)",
        backdropFilter: "blur(8px)",
        padding: "74px 16px 24px",
        overflowY: "auto",
      }}
      onClick={closeSearch}
    >
      <div
        className="zm-card"
        style={{ maxWidth: 760, margin: "0 auto", padding: 22 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Search size={19} color="#0b74d1" />
          <input
            autoFocus
            className="zm-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="DJI дрон, Osmo Pocket, RS 4, Godox, микрофон хайх..."
          />
          <button type="button" className="zm-icon-btn zm-icon-btn-light" aria-label="Хаах" onClick={closeSearch}>
            <X size={17} />
          </button>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 12 }}>
          {QUICK_TERMS.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => setQuery(term)}
              style={{
                padding: "5px 11px",
                borderRadius: 999,
                border: "1px solid var(--border-light)",
                background: "var(--clean-white)",
                fontSize: 12,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {term}
            </button>
          ))}
        </div>

        <div style={{ marginTop: 18, display: "grid", gap: 10 }}>
          {results.map((prod) => (
            <Link
              key={prod.id}
              href={`/products/${prod.id}`}
              onClick={closeSearch}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: 10,
                borderRadius: 14,
                background: "var(--clean-white)",
                border: "1px solid var(--border-light)",
              }}
            >
              <img
                src={prod.thumbnail}
                alt={prod.name}
                style={{ width: 54, height: 54, objectFit: "contain", borderRadius: 10, background: "#fff", padding: 4 }}
              />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#0b74d1" }}>{prod.brandName}</div>
                <div style={{ fontSize: 14, fontWeight: 700, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {prod.name}
                </div>
              </div>
              <strong style={{ fontSize: 14 }}>{formatMnt(prod.price)}</strong>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
