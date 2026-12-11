"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, Play, X } from "lucide-react";
import type { ProductVideo } from "@/lib/types";
import { formatMnt } from "@/lib/store-config";

interface VideoGalleryProps {
  videos: ProductVideo[];
  showAllLink?: boolean;
}

export function VideoGallery({ videos, showAllLink = false }: VideoGalleryProps) {
  const [activeVideo, setActiveVideo] = useState<ProductVideo | null>(null);

  return (
    <>
      <div className="zm-grid-4">
        {videos.map((vid) => (
          <div
            key={vid.id}
            className="zm-card-dark"
            style={{ padding: 0, overflow: "hidden", display: "flex", flexDirection: "column" }}
          >
            <button
              type="button"
              onClick={() => setActiveVideo(vid)}
              aria-label={`${vid.name} видео тоглуулах`}
              style={{
                position: "relative",
                aspectRatio: "4 / 5",
                width: "100%",
                border: "none",
                padding: 0,
                background: "#07111f",
                cursor: "pointer",
                overflow: "hidden",
                textAlign: "left",
              }}
            >
              <img
                src={vid.thumbnail}
                alt={vid.name}
                loading="lazy"
                style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.9 }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to top, rgba(4,10,20,0.88) 0%, transparent 56%)",
                }}
              />
              <span
                className="zm-pill"
                style={{
                  position: "absolute",
                  top: 12,
                  left: 12,
                  background: "rgba(4,10,20,0.78)",
                  color: "var(--cyan-soft)",
                  border: "1px solid var(--border-cyan)",
                }}
              >
                {vid.categoryName}
              </span>
              <span
                style={{
                  position: "absolute",
                  top: 12,
                  right: 12,
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  background: "var(--cyan)",
                  color: "var(--navy-deep)",
                  display: "grid",
                  placeItems: "center",
                  boxShadow: "0 10px 26px rgba(58,169,255,0.48)",
                }}
              >
                <Play size={16} fill="currentColor" />
              </span>
              <div style={{ position: "absolute", left: 14, right: 14, bottom: 14, color: "#ffffff" }}>
                <div style={{ fontSize: 13.5, fontWeight: 700, lineHeight: 1.35 }}>{vid.name}</div>
                {vid.price > 0 && (
                  <div style={{ fontSize: 13, fontWeight: 800, color: "var(--amber-soft)", marginTop: 4 }}>
                    {formatMnt(vid.price)}
                  </div>
                )}
              </div>
            </button>

            <div
              style={{
                padding: "11px 14px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 8,
                borderTop: "1px solid var(--border-dark)",
              }}
            >
              {vid.productId ? (
                <Link
                  href={`/products/${vid.productId}`}
                  style={{ fontSize: 12, fontWeight: 700, color: "var(--cyan-soft)", display: "inline-flex", alignItems: "center", gap: 5 }}
                >
                  Бүтээгдэхүүн үзэх <ArrowRight size={13} />
                </Link>
              ) : (
                <span style={{ fontSize: 12, color: "var(--silver)" }}>Албан ёсны бичлэг</span>
              )}
              {vid.videoUrl && (
                <a
                  href={vid.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube дээр нээх"
                  style={{ color: "var(--silver)", display: "inline-flex", alignItems: "center" }}
                >
                  <ExternalLink size={13} />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {showAllLink && (
        <div style={{ marginTop: 28, textAlign: "center" }}>
          <Link href="/videos" className="zm-btn zm-btn-glass">
            Бүх 20 видеог үзэх <ArrowRight size={15} />
          </Link>
        </div>
      )}

      {/* Video Player Lightbox Modal */}
      {activeVideo && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 130,
            background: "rgba(4, 10, 20, 0.86)",
            backdropFilter: "blur(10px)",
            display: "grid",
            placeItems: "center",
            padding: 16,
          }}
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="zm-card-dark"
            style={{ maxWidth: 840, width: "100%", borderColor: "var(--border-cyan)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: 14 }}>
              <div>
                <div className="zm-eyebrow">{activeVideo.categoryName}</div>
                <h3 className="zm-display" style={{ margin: "4px 0 0", fontSize: 20 }}>
                  {activeVideo.name}
                </h3>
              </div>
              <button type="button" className="zm-icon-btn" aria-label="Хаах" onClick={() => setActiveVideo(null)}>
                <X size={17} />
              </button>
            </div>

            {activeVideo.youtubeId ? (
              <div style={{ aspectRatio: "16 / 9", borderRadius: 14, overflow: "hidden", background: "#000" }}>
                <iframe
                  src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1`}
                  title={activeVideo.name}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  style={{ width: "100%", height: "100%", border: "none" }}
                />
              </div>
            ) : (
              <div style={{ padding: 32, textAlign: "center" }}>
                <a href={activeVideo.videoUrl || "#"} target="_blank" rel="noopener noreferrer" className="zm-btn zm-btn-cyan">
                  Видеог YouTube дээр үзэх <ExternalLink size={14} />
                </a>
              </div>
            )}

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap", marginTop: 16 }}>
              {activeVideo.price > 0 && (
                <strong style={{ fontSize: 18, color: "var(--amber-soft)" }}>{formatMnt(activeVideo.price)}</strong>
              )}
              <div style={{ display: "flex", gap: 10 }}>
                {activeVideo.productId && (
                  <Link href={`/products/${activeVideo.productId}`} className="zm-btn zm-btn-cyan zm-btn-sm" onClick={() => setActiveVideo(null)}>
                    Төхөөрөмж рүү орох <ArrowRight size={14} />
                  </Link>
                )}
                {activeVideo.videoUrl && (
                  <a href={activeVideo.videoUrl} target="_blank" rel="noopener noreferrer" className="zm-btn zm-btn-glass zm-btn-sm">
                    YouTube <ExternalLink size={13} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
