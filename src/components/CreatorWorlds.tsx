"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Camera, Clapperboard, Compass, Sparkles } from "lucide-react";
import type { Product } from "@/lib/types";
import { ProductCard } from "./ProductCard";

interface WorldDef {
  id: string;
  number: string;
  eyebrow: string;
  tag: string;
  headline: string;
  subtitle: string;
  accent: string;
  beam: string;
  bg: string;
  surface: "dark" | "light";
  ctaLabel: string;
  href: string;
  featuredProduct: Product | undefined;
  products: Product[];
}

interface CreatorWorldsProps {
  drone: Product[];
  camera: Product[];
  filmmaking: Product[];
  studio: Product[];
  counts: {
    drone: number;
    camera: number;
    filmmaking: number;
    studio: number;
  };
}

export function CreatorWorlds({
  drone,
  camera,
  filmmaking,
  studio,
  counts,
}: CreatorWorldsProps) {
  const worlds: WorldDef[] = [
    {
      id: "world-drone",
      number: "WORLD 01",
      eyebrow: "DRONE & AERIAL",
      tag: "ALTITUDE · AERIAL CINEMA",
      headline: "SEE THE WORLD DIFFERENTLY.",
      subtitle:
        "DJI Mavic, Mini, Avata, Neo цуврал болон батерей, сэнс, ND шүүлтүүр, хатуу хамгаалалтын хайрцгууд — тэнгэрээс шинэ өнцгөөр бүтээ.",
      accent: "#3aa9ff",
      beam: "radial-gradient(ellipse at top, rgba(58, 169, 255, 0.32) 0%, transparent 72%)",
      bg: "#07111f",
      surface: "dark",
      ctaLabel: `Дрон ба дагалдах (${counts.drone})`,
      href: "/products?world=drone",
      featuredProduct: drone[0],
      products: drone,
    },
    {
      id: "world-camera",
      number: "WORLD 02",
      eyebrow: "CAMERA & CREATOR",
      tag: "PRECISION OPTICS · ACTION",
      headline: "EVERY FRAME TELLS A STORY.",
      subtitle:
        "DJI Osmo Pocket, Osmo Action, Osmo 360, Osmo Nano болон өндөр хурдны санах ой, камерын хамгаалалт, бүтээгчийн өдөр тутмын хэрэгсэл.",
      accent: "#0b74d1",
      beam: "radial-gradient(ellipse at top, rgba(58, 169, 255, 0.16) 0%, transparent 72%)",
      bg: "#f5f7fa",
      surface: "light",
      ctaLabel: `Камер ба экшн (${counts.camera})`,
      href: "/products?world=camera",
      featuredProduct: camera[0],
      products: camera,
    },
    {
      id: "world-filmmaking",
      number: "WORLD 03",
      eyebrow: "FILMMAKING & STABILIZATION",
      tag: "CINEMA MOTION · AUDIO",
      headline: "MAKE EVERY MOVEMENT CINEMATIC.",
      subtitle:
        "DJI Ronin RS 4 Pro, RS 4 Mini, Osmo Mobile тогтворжуулагч болон DJI Mic утасгүй микрофон — кино мэт жигд хөдөлгөөн, цэвэр дуу бичлэг.",
      accent: "#f3a64a",
      beam: "radial-gradient(ellipse at top, rgba(243, 166, 74, 0.25) 0%, transparent 72%)",
      bg: "#0c1522",
      surface: "dark",
      ctaLabel: `Кино ба гимбал (${counts.filmmaking})`,
      href: "/products?world=filmmaking",
      featuredProduct: filmmaking[0],
      products: filmmaking,
    },
    {
      id: "world-studio",
      number: "WORLD 04",
      eyebrow: "STUDIO & LIGHTING",
      tag: "GODOX · BENRO · STUDIO",
      headline: "BUILD YOUR CREATIVE SPACE.",
      subtitle:
        "Godox софтбокс, LED видео гэрэл, 100W утааны машин, хөл болон BENRO албан ёсны студийн тоноглолууд — мэргэжлийн студи бүтээх бүх зүйл.",
      accent: "#0b74d1",
      beam: "radial-gradient(ellipse at top, rgba(243, 166, 74, 0.14) 0%, transparent 72%)",
      bg: "#ffffff",
      surface: "light",
      ctaLabel: `Студи ба гэрэл (${counts.studio})`,
      href: "/products?world=studio",
      featuredProduct: studio[0],
      products: studio,
    },
  ];

  const [litWorlds, setLitWorlds] = useState<Record<string, boolean>>({ "world-drone": true });
  const [activeIdx, setActiveIdx] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.getAttribute("data-world-id");
          const idx = Number(entry.target.getAttribute("data-world-idx") || 0);
          if (entry.isIntersecting && id) {
            setLitWorlds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
            setActiveIdx(idx);
          }
        });
      },
      { threshold: 0.2 }
    );

    refs.current.forEach((el) => {
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const progress = Math.round(((activeIdx + 1) / worlds.length) * 100);
  const icons = [Compass, Camera, Clapperboard, Sparkles];
  const ActiveIcon = icons[activeIdx] || Compass;

  return (
    <div id="creator-worlds" className="zm-worlds-wrap">
      {/* Sticky Creator Studio HUD */}
      <div
        style={{
          position: "sticky",
          top: 70,
          zIndex: 30,
          background: "rgba(7, 17, 31, 0.9)",
          backdropFilter: "blur(14px)",
          borderBottom: "1px solid var(--border-dark)",
          padding: "10px 0",
        }}
      >
        <div
          className="zm-container"
          style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 14, flexWrap: "wrap" }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 12 }}>
            <ActiveIcon size={15} color="var(--cyan)" />
            <span className="zm-display" style={{ fontWeight: 700, letterSpacing: "0.14em", color: "#ffffff" }}>
              {worlds[activeIdx].number} / 04
            </span>
            <span style={{ color: "var(--silver)" }}>· {worlds[activeIdx].eyebrow}</span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {worlds.map((w, i) => (
              <a
                key={w.id}
                href={`#${w.id}`}
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  padding: "4px 10px",
                  borderRadius: 999,
                  background: i === activeIdx ? "rgba(58,169,255,0.22)" : "transparent",
                  color: i === activeIdx ? "var(--cyan-soft)" : "rgba(196,205,215,0.62)",
                  border: `1px solid ${i === activeIdx ? "var(--border-cyan)" : "transparent"}`,
                }}
              >
                0{i + 1}
              </a>
            ))}
            <div style={{ width: 64, height: 4, borderRadius: 999, background: "rgba(255,255,255,0.14)", overflow: "hidden" }}>
              <div
                style={{
                  width: `${progress}%`,
                  height: "100%",
                  background: "linear-gradient(90deg, var(--cyan), var(--amber))",
                  transition: "width 0.4s ease",
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Four Worlds */}
      {worlds.map((world, idx) => {
        const isDark = world.surface === "dark";
        const isLit = Boolean(litWorlds[world.id]);
        const reverse = idx % 2 === 1;

        return (
          <section
            key={world.id}
            id={world.id}
            ref={(el) => {
              refs.current[idx] = el;
            }}
            data-world-id={world.id}
            data-world-idx={idx}
            data-lit={isLit ? "true" : "false"}
            className="zm-world-scene"
            style={{
              background: world.bg,
              color: isDark ? "#ffffff" : "var(--ink-dark)",
            }}
          >
            <div className="zm-world-beam" style={{ background: world.beam }} />

            <div className="zm-container" style={{ position: "relative", zIndex: 2 }}>
              <div className="zm-world-stage" style={{ direction: reverse ? "rtl" : "ltr" }}>
                {/* Floating Product Spotlight Stage */}
                <div
                  className="zm-stage-visual"
                  style={{
                    direction: "ltr",
                    background: isDark
                      ? "radial-gradient(circle at 50% 42%, #1e3148 0%, #091220 100%)"
                      : "radial-gradient(circle at 50% 42%, #ffffff 24%, #e9f1fa 100%)",
                    borderColor: isDark ? "rgba(58,169,255,0.28)" : "var(--border-light)",
                  }}
                >
                  {world.featuredProduct && (
                    <img
                      src={world.featuredProduct.thumbnail}
                      alt={world.featuredProduct.name}
                      loading="lazy"
                      className="zm-float-gear"
                    />
                  )}
                  <span
                    className="zm-pill"
                    style={{
                      position: "absolute",
                      bottom: 16,
                      left: 16,
                      background: isDark ? "rgba(4,10,20,0.82)" : "rgba(7,17,31,0.88)",
                      color: "var(--cyan-soft)",
                      border: "1px solid var(--border-cyan)",
                    }}
                  >
                    {world.number} · {world.tag}
                  </span>
                </div>

                {/* Editorial Copy */}
                <div style={{ direction: "ltr" }}>
                  <div className="zm-eyebrow" style={{ color: world.accent }}>
                    {world.eyebrow}
                  </div>
                  <h2 className="zm-section-title" style={{ color: isDark ? "#ffffff" : "var(--ink-dark)" }}>
                    {world.headline}
                  </h2>
                  <p className="zm-section-sub" style={{ color: isDark ? "var(--silver)" : "var(--ink-muted)" }}>
                    {world.subtitle}
                  </p>
                  <div style={{ marginTop: 26, display: "flex", gap: 12, flexWrap: "wrap" }}>
                    <Link
                      href={world.href}
                      className={isDark ? "zm-btn zm-btn-cyan" : "zm-btn zm-btn-dark"}
                    >
                      {world.ctaLabel} <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </div>

              <div className="zm-grid-4">
                {world.products.map((prod) => (
                  <ProductCard key={prod.id} product={prod} surface={world.surface} />
                ))}
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
