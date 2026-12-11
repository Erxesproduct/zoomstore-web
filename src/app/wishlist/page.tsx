"use client";

import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";
import { CATALOG } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";
import { ProductCard } from "@/components/ProductCard";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const savedProducts = CATALOG.products.filter((p) => wishlist.includes(p.id));

  return (
    <section className="zm-section" style={{ paddingTop: 42 }}>
      <div className="zm-container">
        <div className="zm-section-head" style={{ marginBottom: 28 }}>
          <div>
            <div className="zm-eyebrow">SAVED CREATOR GEAR</div>
            <h1 className="zm-section-title" style={{ color: "var(--ink-dark)" }}>
              Хадгалсан төхөөрөмжүүд ({savedProducts.length})
            </h1>
          </div>
          <Link href="/products" className="zm-link-more">
            Бүх төхөөрөмж үзэх <ArrowRight size={15} />
          </Link>
        </div>

        {savedProducts.length === 0 ? (
          <div className="zm-card" style={{ textAlign: "center", padding: "64px 24px" }}>
            <Heart size={42} color="var(--cyan)" style={{ margin: "0 auto 14px" }} />
            <h2 className="zm-display" style={{ margin: 0, fontSize: 28 }}>
              Хадгалсан төхөөрөмж алга байна
            </h2>
            <p style={{ color: "var(--ink-muted)", fontSize: 14, marginTop: 8 }}>
              Сонирхсон дрон, камер, гимбал болон гэрлүүдээ зүрхэн дээр дарж хадгалаарай.
            </p>
            <div style={{ marginTop: 22 }}>
              <Link href="/products" className="zm-btn zm-btn-cyan">
                Бүтээгдэхүүн судлах <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        ) : (
          <div className="zm-grid-4">
            {savedProducts.map((prod) => (
              <ProductCard key={prod.id} product={prod} surface="light" />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
