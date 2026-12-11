import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ZOOM STORE | The Creator Universe",
  description: "DJI, BENRO, Godox, Peak Design, Ulanzi албан ёсны борлуулагч — Улаанбаатар.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mn">
      <body>{children}</body>
    </html>
  );
}
