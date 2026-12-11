import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { CATALOG } from "@/lib/catalog";
import { VideoGallery } from "@/components/VideoGallery";

export const metadata: Metadata = {
  title: "Бичлэг ба туршилт | ZOOM STORE",
  description:
    "Zoom Store-ийн албан ёсны 20 бүтээгдэхүүний видео танилцуулга — DJI RS 4, Avata, Osmo Pocket, Action ба дагалдах хэрэгслүүд.",
};

export default function VideosPage() {
  return (
    <section
      className="zm-section"
      style={{
        background: "var(--navy)",
        color: "#ffffff",
        paddingTop: 48,
      }}
    >
      <div className="zm-container">
        <div className="zm-section-head">
          <div>
            <div className="zm-eyebrow">
              <Play size={13} fill="currentColor" />
              <span>SEE IT IN ACTION · {CATALOG.videos.length} БҮТЭЭГДЭХҮҮНИЙ БИЧЛЭГ</span>
            </div>
            <h1 className="zm-section-title" style={{ color: "#ffffff" }}>
              Бүтээгдэхүүний видео галерей
            </h1>
            <p className="zm-section-sub" style={{ color: "var(--silver)" }}>
              Zoomstore.mn-ийн албан ёсны видео танилцуулгууд — дурын бичлэг дээр дарж шууд үзэж, бүтээгдэхүүн рүү
              шилжээрэй.
            </p>
          </div>
          <Link href="/products" className="zm-btn zm-btn-cyan zm-btn-sm">
            Бүх төхөөрөмж үзэх <ArrowRight size={14} />
          </Link>
        </div>

        <VideoGallery videos={CATALOG.videos} />
      </div>
    </section>
  );
}
