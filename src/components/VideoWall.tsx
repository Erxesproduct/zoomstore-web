"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, Play, X } from "lucide-react";
import type { ProductVideo } from "@/lib/types";
import { formatMnt } from "@/lib/store-config";

interface VideoWallProps {
  videos: ProductVideo[];
}

export function VideoWall({ videos }: VideoWallProps) {
  const [featuredIdx, setFeaturedIdx] = useState(0);
  const [modalVideo, setModalVideo] = useState<ProductVideo | null>(null);

  if (videos.length === 0) return null;

  const featured = videos[featuredIdx] || videos[0];
  const verticalReels = videos.filter((_, i) => i !== featuredIdx).slice(0, 2);
  const filmstrip = videos.slice(0, 10);

  return (
    <section
      className="zm-section"
      style={{
        background:
          "radial-gradient(ellipse 65% 48% at 24% 0%, rgba(58, 169, 255, 0.16), transparent 60%), #050b14",
        color: "#ffffff",
      }}
    >
      <div className="zm-container">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 18,
            flexWrap: "wrap",
            marginBottom: 32,
          }}
        >
          <div>
            <div className="zm-eyebrow">
              <Play size={12} fill="currentColor" />
              <span>ZOOM MEDIA PLATFORM · {videos.length} OFFICIAL VIDEOS</span>
            </div>
            <h2 className="zm-section-title" style={{ color: "#ffffff" }}>
              SEE IT IN ACTION.
            </h2>
          </div>

          <Link href="/videos" className="zm-btn zm-btn-glass zm-btn-sm">
            Бүх {videos.length} бичлэг үзэх <ArrowRight size={14} />
          </Link>
        </div>

        {/* Asymmetric Cinema Wall: 1 Large 16:9 Featured + 2 Tall Vertical Reels */}
        <div className="zm-media-wall">
          {/* Left: Large Featured Widescreen Video */}
          <div
            style={{
              background: "#0b1422",
              borderRadius: 24,
              overflow: "hidden",
              border: "1px solid var(--border-cyan)",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <button
              type="button"
              onClick={() => setModalVideo(featured)}
              aria-label={`${featured.name} видеог тоглуулах`}
              style={{
                position: "relative",
                aspectRatio: "16 / 10",
                width: "100%",
                border: "none",
                padding: 0,
                background: "#040a14",
                cursor: "pointer",
                overflow: "hidden",
                textAlign: "left",
              }}
            >
              <img
                src={featured.thumbnail}
                alt={featured.name}
                loading="lazy"
                style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.88 }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to top, rgba(4,10,20,0.92) 0%, rgba(4,10,20,0.2) 55%, rgba(4,10,20,0.35) 100%)",
                }}
              />
              <span
                className="zm-pill"
                style={{
                  position: "absolute",
                  top: 16,
                  left: 16,
                  background: "rgba(4,10,20,0.78)",
                  color: "var(--cyan-soft)",
                  border: "1px solid var(--border-cyan)",
                }}
              >
                FEATURED DEMO · {featured.categoryName}
              </span>
              <span
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  width: 68,
                  height: 68,
                  borderRadius: "50%",
                  background: "rgba(58,169,255,0.94)",
                  color: "var(--navy-deep)",
                  display: "grid",
                  placeItems: "center",
                  boxShadow: "0 0 0 12px rgba(58,169,255,0.18), 0 18px 40px rgba(0,0,0,0.6)",
                }}
              >
                <Play size={26} fill="currentColor" style={{ marginLeft: 3 }} />
              </span>
            </button>

            <div
              style={{
                padding: "18px 22px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 16,
                flexWrap: "wrap",
              }}
            >
              <div style={{ minWidth: 0 }}>
                <h3 className="zm-display" style={{ margin: 0, fontSize: 22, color: "#ffffff" }}>
                  {featured.name}
                </h3>
                {featured.price > 0 && (
                  <div style={{ fontSize: 15, fontWeight: 800, color: "var(--amber-soft)", marginTop: 4 }}>
                    {formatMnt(featured.price)}
                  </div>
                )}
              </div>

              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                {featured.productId && (
                  <Link href={`/products/${featured.productId}`} className="zm-btn zm-btn-cyan zm-btn-sm">
                    Бүтээгдэхүүн үзэх <ArrowRight size={14} />
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* Right: 2 Vertical 9:16 Creator Reels */}
          <div className="zm-media-vertical-pair">
            {verticalReels.map((reel) => (
              <div
                key={reel.id}
                style={{
                  background: "#0b1422",
                  borderRadius: 22,
                  overflow: "hidden",
                  border: "1px solid var(--border-dark)",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <button
                  type="button"
                  onClick={() => setModalVideo(reel)}
                  aria-label={`${reel.name} богино бичлэг тоглуулах`}
                  style={{
                    position: "relative",
                    flex: 1,
                    minHeight: 290,
                    width: "100%",
                    border: "none",
                    padding: 0,
                    background: "#040a14",
                    cursor: "pointer",
                    overflow: "hidden",
                    textAlign: "left",
                  }}
                >
                  <img
                    src={reel.thumbnail}
                    alt={reel.name}
                    loading="lazy"
                    style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.88 }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "linear-gradient(to top, rgba(4,10,20,0.94) 0%, transparent 58%)",
                    }}
                  />
                  <span
                    style={{
                      position: "absolute",
                      top: 12,
                      right: 12,
                      width: 38,
                      height: 38,
                      borderRadius: "50%",
                      background: "rgba(58,169,255,0.92)",
                      color: "var(--navy-deep)",
                      display: "grid",
                      placeItems: "center",
                    }}
                  >
                    <Play size={15} fill="currentColor" style={{ marginLeft: 2 }} />
                  </span>
                  <div style={{ position: "absolute", left: 12, right: 12, bottom: 12, color: "#ffffff" }}>
                    <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", color: "var(--cyan-soft)" }}>
                      REEL · {reel.categoryName}
                    </div>
                    <div style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.32, marginTop: 4 }}>
                      {reel.name}
                    </div>
                  </div>
                </button>

                <div style={{ padding: "10px 12px", borderTop: "1px solid var(--border-dark)", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6 }}>
                  <span style={{ fontSize: 12.5, fontWeight: 800, color: "var(--amber-soft)" }}>
                    {reel.price > 0 ? formatMnt(reel.price) : "Видео"}
                  </span>
                  {reel.productId && (
                    <Link href={`/products/${reel.productId}`} style={{ fontSize: 11.5, fontWeight: 700, color: "var(--cyan-soft)" }}>
                      Үзэх →
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Filmstrip Selector */}
        <div className="zm-media-filmstrip" aria-label="Видео сонгох">
          {filmstrip.map((vid, idx) => (
            <button
              key={vid.id}
              type="button"
              className="zm-media-chip"
              data-active={idx === featuredIdx ? "true" : "false"}
              onClick={() => setFeaturedIdx(idx)}
            >
              <img
                src={vid.thumbnail}
                alt={vid.name}
                loading="lazy"
                style={{ width: 48, height: 48, borderRadius: 10, objectFit: "cover", flexShrink: 0 }}
              />
              <span style={{ fontSize: 11.5, fontWeight: 600, lineHeight: 1.3, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>
                {vid.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Cinema YouTube Lightbox */}
      {modalVideo && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 130,
            background: "rgba(4, 10, 20, 0.88)",
            backdropFilter: "blur(10px)",
            display: "grid",
            placeItems: "center",
            padding: 16,
          }}
          onClick={() => setModalVideo(null)}
        >
          <div
            className="zm-card-dark"
            style={{ maxWidth: 860, width: "100%", borderColor: "var(--border-cyan)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: 14 }}>
              <div>
                <div className="zm-eyebrow">{modalVideo.categoryName}</div>
                <h3 className="zm-display" style={{ margin: "4px 0 0", fontSize: 20 }}>
                  {modalVideo.name}
                </h3>
              </div>
              <button type="button" className="zm-icon-btn" aria-label="Хаах" onClick={() => setModalVideo(null)}>
                <X size={17} />
              </button>
            </div>

            {modalVideo.youtubeId ? (
              <div style={{ aspectRatio: "16 / 9", borderRadius: 14, overflow: "hidden", background: "#000" }}>
                <iframe
                  src={`https://www.youtube.com/embed/${modalVideo.youtubeId}?autoplay=1`}
                  title={modalVideo.name}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  style={{ width: "100%", height: "100%", border: "none" }}
                />
              </div>
            ) : (
              <div style={{ padding: 32, textAlign: "center" }}>
                <a href={modalVideo.videoUrl || "#"} target="_blank" rel="noopener noreferrer" className="zm-btn zm-btn-cyan">
                  YouTube дээр үзэх <ExternalLink size={14} />
                </a>
              </div>
            )}

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap", marginTop: 16 }}>
              {modalVideo.price > 0 && (
                <strong style={{ fontSize: 18, color: "var(--amber-soft)" }}>{formatMnt(modalVideo.price)}</strong>
              )}
              <div style={{ display: "flex", gap: 10 }}>
                {modalVideo.productId && (
                  <Link href={`/products/${modalVideo.productId}`} className="zm-btn zm-btn-cyan zm-btn-sm" onClick={() => setModalVideo(null)}>
                    Бүтээгдэхүүн рүү орох <ArrowRight size={14} />
                  </Link>
                )}
                {modalVideo.videoUrl && (
                  <a href={modalVideo.videoUrl} target="_blank" rel="noopener noreferrer" className="zm-btn zm-btn-glass zm-btn-sm">
                    YouTube <ExternalLink size={13} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
