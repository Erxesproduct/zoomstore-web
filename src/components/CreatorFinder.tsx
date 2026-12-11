"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Camera,
  Clapperboard,
  Compass,
  Mic,
  Plane,
  Sparkles,
  Video,
} from "lucide-react";
import { CATALOG } from "@/lib/catalog";
import { ProductCard } from "./ProductCard";

const PURPOSES = [
  {
    key: "aerial",
    label: "Aerial photography",
    mn: "Агаарын зураг авалт",
    icon: Plane,
    desc: "DJI дрон, нэмэлт батерей, шүүлтүүр болон тээвэрлэлтийн хамгаалалтын кэйсүүд.",
  },
  {
    key: "vlogging",
    label: "Vlogging",
    mn: "Влог & Контент",
    icon: Video,
    desc: "Халаасанд багтах Osmo Pocket, гар утасны гимбал, мини LED гэрэл болон микрофон.",
  },
  {
    key: "filmmaking",
    label: "Professional filmmaking",
    mn: "Кино & Видео продакшн",
    icon: Clapperboard,
    desc: "DJI Ronin RS 4 цуврал, киноны тогтворжуулагч, утасгүй дуу болон хүчирхэг гэрэлтүүлэг.",
  },
  {
    key: "travel",
    label: "Travel content",
    mn: "Аяллын контент",
    icon: Compass,
    desc: "Авсаархан дрон, хатуу цүнх, цэнэглэгч болон хаана ч бэлэн аяллын хэрэгслүүд.",
  },
  {
    key: "action",
    label: "Sports and action",
    mn: "Спорт ба экшн",
    icon: Camera,
    desc: "Osmo Action, 360 камер, усны хамгаалалт болон соронзон бэхэлгээнүүд.",
  },
  {
    key: "studio",
    label: "Studio photography",
    mn: "Студийн зураг авалт",
    icon: Sparkles,
    desc: "Godox софтбокс, LED гэрэл, утааны машин, студийн хөл болон гэрэлтүүлгийн тоноглол.",
  },
  {
    key: "podcast",
    label: "Podcast and interviews",
    mn: "Подкаст ба ярилцлага",
    icon: Mic,
    desc: "DJI Mic утасгүй микрофон болон цэвэр дуу, зөөлөн гэрэлтэй ярилцлагын бүрдэл.",
  },
];

export function CreatorFinder() {
  const [activeKey, setActiveKey] = useState(PURPOSES[0].key);
  const current = PURPOSES.find((p) => p.key === activeKey) || PURPOSES[0];

  const matching = useMemo(
    () => CATALOG.products.filter((p) => p.inStock && p.purposes.includes(activeKey)),
    [activeKey]
  );

  return (
    <section
      id="creator-finder"
      className="zm-section"
      style={{
        background:
          "radial-gradient(ellipse 68% 55% at 50% 0%, rgba(58, 169, 255, 0.2), transparent 64%), var(--navy-deep)",
        color: "#ffffff",
      }}
    >
      <div className="zm-container">
        <div className="zm-section-head">
          <div>
            <div className="zm-eyebrow">INTERACTIVE CREATOR EQUIPMENT FINDER</div>
            <h2 className="zm-section-title" style={{ color: "#ffffff" }}>
              Ямар контент бүтээх гэж байна?
            </h2>
            <p className="zm-section-sub" style={{ color: "var(--silver)" }}>
              {current.desc}
            </p>
          </div>
          <Link
            href={`/products?purpose=${encodeURIComponent(activeKey)}`}
            className="zm-btn zm-btn-cyan"
          >
            Тохирох {matching.length} төхөөрөмж үзэх <ArrowRight size={15} />
          </Link>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 30 }}>
          {PURPOSES.map((p) => {
            const Icon = p.icon;
            const active = p.key === activeKey;
            return (
              <button
                key={p.key}
                type="button"
                onClick={() => setActiveKey(p.key)}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "10px 16px",
                  borderRadius: 999,
                  border: `1.5px solid ${active ? "var(--cyan)" : "var(--border-dark)"}`,
                  background: active ? "var(--cyan)" : "rgba(255,255,255,0.06)",
                  color: active ? "var(--navy-deep)" : "#ffffff",
                  fontSize: 12.5,
                  fontWeight: 700,
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
              >
                <Icon size={14} />
                <span>{p.mn}</span>
              </button>
            );
          })}
        </div>

        <div className="zm-grid-4">
          {matching.slice(0, 4).map((prod) => (
            <ProductCard key={prod.id} product={prod} surface="dark" />
          ))}
        </div>
      </div>
    </section>
  );
}
