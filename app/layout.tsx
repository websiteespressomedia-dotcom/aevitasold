import type { Metadata } from "next";
// import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

export const metadata: Metadata = {
  title: "Aevitas Ceramics | Porcelain Tile Exporter from India",
  description: "Aevitas Ceramics is a leading porcelain tile exporter from India. Explore large format porcelain tiles, porcelain floor tiles, and porcelain slab tiles for global importers and distributors.",
  keywords: [
    "Porcelain tile exporter from India",
    "Large format porcelain tiles",
    "Porcelain floor tiles manufacturer India",
    "Porcelain slab tiles",
    "Tile exporter for importers and distributors",
    "Porcelain floor tiles",
    "Porcelain tile manufacturer India",
    "Ceramic tile exporter India",
    "Bulk porcelain tiles",
    "Trade porcelain tiles",
  ],
  authors: [{ name: "Aevitas Ceramics" }],
  creator: "Aevitas Ceramics",
  publisher: "Aevitas Ceramics",
  metadataBase: new URL("http://localhost:3001"),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://aevitasceramics.com",
    siteName: "Aevitas Ceramics",
    title: "Aevitas Ceramics | Porcelain Tile Exporter from India",
    description: "Aevitas Ceramics is a leading porcelain tile exporter from India. Explore large format porcelain tiles, porcelain floor tiles, and porcelain slab tiles for global importers and distributors.",
    images: [
      {
        url: "/images/logo/Aevitas_Logo_W.png",
        width: 512,
        height: 512,
        alt: "Aevitas Ceramics Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aevitas Ceramics | Porcelain Tile Exporter from India",
    description: "Explore premium porcelain floor tiles, large format tiles & slab solutions from India's trusted tile exporter.",
    images: ["/images/logo/Aevitas_Logo_W.png"],
  },
  icons: {
    icon: { url: "/images/logo/Aevitas_Logo_W.png", sizes: "512x512" },
  },
};

import CustomCursor from "@/components/common/CustomCursor";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body cz-shortcut-listen="true" >
        <CustomCursor />
        <SmoothScroll>
          <Navbar />
            <main>
           {children}
            </main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
