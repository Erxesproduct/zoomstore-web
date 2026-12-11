import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/lib/store-context";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { SearchOverlay } from "@/components/SearchOverlay";
import { QuickViewModal } from "@/components/QuickViewModal";
import { ToastNotice } from "@/components/ToastNotice";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ZOOM STORE | The Creator Universe — DJI, BENRO & Cinema Gear",
  description:
    "Таны төсөөллийг бодит дүрс болгох технологи, төхөөрөмж, шийдлүүд. DJI дрон, Osmo, Ronin, Godox, BENRO, Peak Design, Ulanzi болон гэрэл зургийн студи түрээс.",
  openGraph: {
    title: "ZOOM STORE — Capture What Others Can't",
    description:
      "DJI, BENRO албан ёсны борлуулагч — Дрон, камер, киноны гимбал, студийн гэрэлтүүлэг болон студи түрээс. БГД, Нарны гүүрний баруун урд 4б байр.",
    locale: "mn_MN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mn" className={`${manrope.variable} ${spaceGrotesk.variable}`}>
      <body>
        <StoreProvider>
          <Header />
          <main style={{ minHeight: "74vh" }}>{children}</main>
          <Footer />
          <CartDrawer />
          <SearchOverlay />
          <QuickViewModal />
          <ToastNotice />
        </StoreProvider>
      </body>
    </html>
  );
}
