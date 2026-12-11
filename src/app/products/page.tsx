import { Suspense } from "react";
import type { Metadata } from "next";
import { CatalogBrowser } from "@/components/CatalogBrowser";

export const metadata: Metadata = {
  title: "Бүх төхөөрөмжүүд | ZOOM STORE",
  description:
    "DJI дрон, Osmo Pocket, Osmo Action, Ronin гимбал, Godox гэрэлтүүлэг болон бүтээгчийн тоноглолын бүрэн каталог.",
};

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="zm-container zm-section" style={{ color: "var(--ink-muted)" }}>
          Бүтээгдэхүүний каталогийг ачаалж байна...
        </div>
      }
    >
      <CatalogBrowser />
    </Suspense>
  );
}
