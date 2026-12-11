"use client";

import React, { Suspense, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import {
  Aperture,
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import { CATALOG, CATEGORY_IDS } from "@/lib/catalog";
import { STORE_CONFIG } from "@/lib/store-config";
import { useStore } from "@/lib/store-context";

interface NavItem {
  label: string;
  href: string;
  hasMega?: boolean;
  match?: {
    path?: string;
    brand?: string;
  };
}

const DESKTOP_NAV: NavItem[] = [
  { label: "Нүүр", href: "/", match: { path: "/" } },
  { label: "Бүтээгдэхүүн", href: "/products", hasMega: true, match: { path: "/products" } },
  { label: "DJI", href: "/products?brand=DJI", match: { brand: "DJI" } },
  { label: "BENRO", href: "/products?brand=BENRO", match: { brand: "BENRO" } },
  { label: "Бичлэг", href: "/videos", match: { path: "/videos" } },
  { label: "Студи түрээс", href: "/studio", match: { path: "/studio" } },
  { label: "Бидний тухай", href: "/about", match: { path: "/about" } },
];

function isNavActive(
  item: NavItem,
  pathname: string,
  searchParams: ReturnType<typeof useSearchParams>
): boolean {
  if (!item.match) return false;
  if (item.match.path === "/") return pathname === "/";
  if (item.match.path === "/videos") return pathname === "/videos";
  if (item.match.path === "/studio") return pathname === "/studio";
  if (item.match.path === "/about") return pathname === "/about";
  if (item.match.path === "/products") {
    return pathname === "/products" && !searchParams.get("brand");
  }
  if (pathname !== "/products") return false;
  if (item.match.brand) {
    return (searchParams.get("brand") || "").toUpperCase() === item.match.brand.toUpperCase();
  }
  return false;
}

function DesktopNavLinks({
  megaOpen,
  onTriggerEnter,
  onTriggerToggle,
  onCloseImmediate,
}: {
  megaOpen: boolean;
  onTriggerEnter: () => void;
  onTriggerToggle: () => void;
  onCloseImmediate: () => void;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  return (
    <nav className="zm-nav" aria-label="Үндсэн цэс">
      {DESKTOP_NAV.map((item) => {
        const active = isNavActive(item, pathname, searchParams);
        if (item.hasMega) {
          return (
            <div key={item.label} className="zm-nav-item" onMouseEnter={onTriggerEnter}>
              <button
                type="button"
                aria-expanded={megaOpen}
                aria-haspopup="menu"
                className="zm-nav-link"
                data-active={megaOpen || active ? "true" : "false"}
                onClick={onTriggerToggle}
                style={{ border: "none", background: "transparent", cursor: "pointer" }}
              >
                <span>{item.label}</span>
                <ChevronDown
                  size={12}
                  style={{
                    transform: megaOpen ? "rotate(180deg)" : "none",
                    transition: "transform 0.2s ease",
                  }}
                />
              </button>
            </div>
          );
        }
        return (
          <div key={item.label} className="zm-nav-item" onMouseEnter={onCloseImmediate}>
            <Link
              href={item.href}
              className="zm-nav-link"
              data-active={active ? "true" : "false"}
              onClick={onCloseImmediate}
            >
              {item.label}
            </Link>
          </div>
        );
      })}
    </nav>
  );
}

export function Header() {
  const { cartCount, wishlist, openCart, openSearch } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [megaPinned, setMegaPinned] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const shellRef = useRef<HTMLDivElement | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelCloseTimer = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const scheduleClose = useCallback(() => {
    if (megaPinned) return;
    cancelCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setMegaOpen(false);
    }, 280);
  }, [megaPinned, cancelCloseTimer]);

  const closeImmediate = useCallback(() => {
    cancelCloseTimer();
    setMegaPinned(false);
    setMegaOpen(false);
  }, [cancelCloseTimer]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeImmediate();
        setMobileOpen(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (shellRef.current && !shellRef.current.contains(e.target as Node)) {
        closeImmediate();
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointerDown);
      cancelCloseTimer();
    };
  }, [closeImmediate, cancelCloseTimer]);

  const djiCat = CATALOG.categories.find((c) => c.id === CATEGORY_IDS.DJI_PRODUCTS);
  const topWorlds = [
    { label: "Drone & Aerial", href: "/products?world=drone", count: CATALOG.stats.droneWorldCount },
    { label: "Camera & Creator", href: "/products?world=camera", count: CATALOG.stats.cameraWorldCount },
    { label: "Filmmaking & Gimbal", href: "/products?world=filmmaking", count: CATALOG.stats.filmmakingWorldCount },
    { label: "Studio & Lighting", href: "/products?world=studio", count: CATALOG.stats.studioWorldCount },
  ];
  const featuredThumbs = CATALOG.categories.slice(0, 4);

  return (
    <>
      <header className="zm-header-wrap">
        <div
          ref={shellRef}
          className="zm-header-shell"
          data-scrolled={scrolled ? "true" : "false"}
          onMouseLeave={scheduleClose}
        >
          <div className="zm-header-left">
            <button
              type="button"
              className="zm-icon-btn zm-mobile-trigger"
              aria-label="Цэс нээх"
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={17} />
            </button>

            <Link href="/" className="zm-brand" onClick={closeImmediate}>
              <span className="zm-brand-mark" aria-hidden="true">
                <Aperture size={18} />
              </span>
              <span>
                <span className="zm-brand-title" style={{ display: "block" }}>
                  ZOOM STORE
                </span>
                <span className="zm-brand-sub" style={{ display: "block" }}>
                  CREATOR UNIVERSE
                </span>
              </span>
            </Link>
          </div>

          <Suspense fallback={<nav className="zm-nav" aria-label="Үндсэн цэс" />}>
            <DesktopNavLinks
              megaOpen={megaOpen}
              onTriggerEnter={() => {
                cancelCloseTimer();
                setMegaOpen(true);
              }}
              onTriggerToggle={() => {
                cancelCloseTimer();
                setMegaOpen((prev) => {
                  const next = !prev;
                  setMegaPinned(next);
                  return next;
                });
              }}
              onCloseImmediate={closeImmediate}
            />
          </Suspense>

          <div className="zm-nav-actions">
            <button
              type="button"
              className="zm-icon-btn"
              aria-label="Хайх"
              onClick={() => {
                closeImmediate();
                openSearch();
              }}
            >
              <Search size={15} />
            </button>

            <Link href="/wishlist" className="zm-icon-btn" aria-label="Хадгалсан" onClick={closeImmediate}>
              <Heart size={15} />
              {wishlist.length > 0 && <span className="zm-badge-count">{wishlist.length}</span>}
            </Link>

            <Link href="/orders" className="zm-icon-btn" aria-label="Захиалгууд" onClick={closeImmediate}>
              <User size={15} />
            </Link>

            <button
              type="button"
              className="zm-icon-btn"
              aria-label="Сагс"
              onClick={() => {
                closeImmediate();
                openCart();
              }}
            >
              <ShoppingBag size={15} />
              {cartCount > 0 && <span className="zm-badge-count">{cartCount}</span>}
            </button>
          </div>

          {/* Zero-Gap Hover Bridge Mega Menu */}
          {megaOpen && (
            <div
              className="zm-mega-bridge"
              onMouseEnter={cancelCloseTimer}
              onMouseLeave={scheduleClose}
            >
              <div className="zm-mega-panel" role="menu">
                {/* Column 1: DJI Ecosystem */}
                <div>
                  <div className="zm-eyebrow" style={{ marginBottom: 12 }}>
                    DJI ЭКОСИСТЕМ
                  </div>
                  <div style={{ display: "grid", gap: 6 }}>
                    <Link
                      href="/products?brand=DJI"
                      onClick={closeImmediate}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        padding: "7px 10px",
                        borderRadius: 10,
                        background: "rgba(58,169,255,0.14)",
                        color: "var(--cyan-soft)",
                        fontSize: 13,
                        fontWeight: 700,
                      }}
                    >
                      <span>Бүх DJI төхөөрөмж</span>
                      <span>{CATALOG.stats.djiCount}</span>
                    </Link>
                    {(djiCat?.children || []).slice(0, 7).map((ch) => (
                      <Link
                        key={ch.id}
                        href={`/products?category=${ch.id}`}
                        onClick={closeImmediate}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          padding: "5px 10px",
                          borderRadius: 8,
                          fontSize: 13,
                          color: "rgba(245,247,250,0.88)",
                        }}
                      >
                        <span>{ch.name}</span>
                        <span style={{ color: "var(--silver)", fontSize: 12 }}>{ch.count}</span>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Column 2: Four Worlds & Categories */}
                <div>
                  <div className="zm-eyebrow" style={{ marginBottom: 12 }}>
                    4 БҮТЭЭЛЧ ЕРТӨНЦ
                  </div>
                  <div style={{ display: "grid", gap: 6, marginBottom: 16 }}>
                    {topWorlds.map((w) => (
                      <Link
                        key={w.label}
                        href={w.href}
                        onClick={closeImmediate}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          padding: "7px 10px",
                          borderRadius: 10,
                          background: "rgba(255,255,255,0.05)",
                          fontSize: 13,
                          fontWeight: 600,
                          color: "#ffffff",
                        }}
                      >
                        <span>{w.label}</span>
                        <span style={{ color: "var(--cyan-soft)", fontSize: 12 }}>{w.count}</span>
                      </Link>
                    ))}
                  </div>

                  <div className="zm-eyebrow" style={{ marginBottom: 8 }}>
                    АНГИЛЛУУД
                  </div>
                  <div style={{ display: "grid", gap: 4 }}>
                    {CATALOG.categories.slice(1, 6).map((cat) => (
                      <Link
                        key={cat.id}
                        href={`/products?category=${cat.id}`}
                        onClick={closeImmediate}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          padding: "4px 8px",
                          fontSize: 12.5,
                          color: "var(--silver)",
                        }}
                      >
                        <span>{cat.name}</span>
                        <span>{cat.count}</span>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Column 3: Visual Category Cards */}
                <div>
                  <div className="zm-eyebrow" style={{ marginBottom: 12 }}>
                    ОНЦЛОХ ЧИГЛЭЛҮҮД
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                    {featuredThumbs.map((cat) => (
                      <Link
                        key={cat.id}
                        href={`/products?category=${cat.id}`}
                        onClick={closeImmediate}
                        style={{
                          borderRadius: 14,
                          overflow: "hidden",
                          background: "rgba(255,255,255,0.06)",
                          border: "1px solid var(--border-dark)",
                          padding: 10,
                          display: "flex",
                          flexDirection: "column",
                          gap: 8,
                        }}
                      >
                        <div style={{ height: 68, borderRadius: 10, background: "#ffffff", padding: 6 }}>
                          <img
                            src={cat.image || "/images/scenes/hero-zoom.webp"}
                            alt={cat.name}
                            style={{ width: "100%", height: "100%", objectFit: "contain" }}
                          />
                        </div>
                        <div style={{ fontSize: 11.5, fontWeight: 700, lineHeight: 1.3, color: "#ffffff" }}>
                          {cat.name}
                        </div>
                      </Link>
                    ))}
                  </div>

                  <Link
                    href="/products"
                    onClick={closeImmediate}
                    className="zm-btn zm-btn-cyan zm-btn-sm"
                    style={{ width: "100%", marginTop: 12 }}
                  >
                    Бүх {CATALOG.stats.totalProducts} төхөөрөмж үзэх
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 120,
            background: "rgba(4, 10, 20, 0.76)",
            backdropFilter: "blur(8px)",
            display: "flex",
          }}
          onClick={() => setMobileOpen(false)}
        >
          <aside
            style={{
              width: "min(340px, 88vw)",
              height: "100%",
              background: "var(--navy)",
              color: "#ffffff",
              borderRight: "1px solid var(--border-cyan)",
              padding: "20px 18px 28px",
              overflowY: "auto",
              display: "flex",
              flexDirection: "column",
              gap: 16,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span className="zm-brand-title">ZOOM STORE</span>
              <button
                type="button"
                className="zm-icon-btn"
                aria-label="Цэс хаах"
                onClick={() => setMobileOpen(false)}
              >
                <X size={17} />
              </button>
            </div>

            <div style={{ display: "grid", gap: 6 }}>
              {DESKTOP_NAV.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    padding: "12px 14px",
                    borderRadius: 12,
                    background: "rgba(255,255,255,0.06)",
                    fontSize: 15,
                    fontWeight: 700,
                  }}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/delivery"
                onClick={() => setMobileOpen(false)}
                style={{
                  padding: "12px 14px",
                  borderRadius: 12,
                  background: "rgba(255,255,255,0.04)",
                  fontSize: 14,
                  fontWeight: 600,
                  color: "var(--silver)",
                }}
              >
                Хүргэлт ба буцаалт
              </Link>
            </div>

            <div style={{ marginTop: "auto", paddingTop: 16, borderTop: "1px solid var(--border-dark)", fontSize: 12.5, color: "var(--silver)" }}>
              <div>Утас: {STORE_CONFIG.phone}</div>
              <div style={{ marginTop: 4 }}>{STORE_CONFIG.storeLocation.shortAddress}</div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
