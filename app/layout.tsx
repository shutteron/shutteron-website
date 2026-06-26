import type { Metadata } from "next";
import "./globals.css";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

const siteName = "瞬響 - shutter on -";
const siteTitle = "瞬響 - shutter on -｜熊本の写真撮影・動画撮影・ドローン撮影";
const siteDescription =
  "熊本を拠点に、企業・店舗撮影、プロフィール撮影、HP/SNS用素材撮影、動画撮影、ドローン撮影を行う「瞬響 - shutter on -」の公式HPです。人や企業の魅力を、伝わる写真と映像に整えます。";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://shutter-on.com";
const ogpImage = "/images/ogp.jpg";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: `%s｜${siteName}`,
  },
  description: siteDescription,
  applicationName: siteName,
  keywords: [
    "熊本 写真撮影",
    "熊本 プロフィール撮影",
    "熊本 企業撮影",
    "熊本 ドローン撮影",
    "HP用写真撮影",
    "SNS素材撮影",
    "動画撮影",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    type: "website",
    url: "/",
    siteName,
    locale: "ja_JP",
    images: [
      {
        url: ogpImage,
        width: 1200,
        height: 630,
        alt: "瞬響 - shutter on -｜熊本の写真撮影・動画撮影・ドローン撮影",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [ogpImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="bg-stone font-sans text-ink antialiased">
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
