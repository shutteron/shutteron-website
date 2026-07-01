import Image from "next/image";
import type { Metadata } from "next";
import { Instagram } from "lucide-react";
import { PageIntro } from "@/components/PageIntro";
import { CtaButton } from "@/components/CtaButton";

const instagramUrl = "https://www.instagram.com/shutteron_photo/";

export const metadata: Metadata = {
  title: "プロフィール",
  description:
    "瞬響 - shutter on - 代表 平山潤一のプロフィール。熊本を拠点に活動する写真家・ドローンパイロットとして、企業撮影、プロフィール撮影、動画撮影、ドローン撮影に対応しています。",
  alternates: {
    canonical: "/profile",
  },
  openGraph: {
    title: "プロフィール｜瞬響 - shutter on -",
    description:
      "熊本を拠点に活動する写真家・ドローンパイロット、平山潤一のプロフィールです。",
    type: "website",
    url: "/profile",
    images: [
      {
        url: "/images/ogp.jpg",
        width: 1200,
        height: 630,
        alt: "プロフィール｜瞬響 - shutter on -",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "プロフィール｜瞬響 - shutter on -",
    description:
      "熊本を拠点に活動する写真家・ドローンパイロット、平山潤一のプロフィールです。",
    images: ["/images/ogp.jpg"],
  },
};

export default function ProfilePage() {
  return (
    <main>
      <PageIntro
        eyebrow="Profile"
        title="プロフィール"
        description="瞬響 - shutter on - 代表 平山潤一。熊本を拠点に活動する写真家・ドローンパイロットです。"
      />
      <section className="bg-stone px-5 py-14 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div className="relative aspect-[4/5] overflow-hidden bg-[linear-gradient(145deg,#101010,#5f5f5b_58%,#e8e6df)] shadow-soft">
            <Image
              src="/images/profile/junichi.jpg"
              alt="瞬響 - shutter on - 代表 平山潤一のプロフィール写真"
              fill
              priority
              className="object-cover object-[50%_20%]"
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-ink/45 sm:tracking-[0.34em]">Junichi Hirayama</p>
            <h2 className="mt-5 font-serif text-[2rem] leading-tight sm:text-5xl">
              撮ることを、
              <br />
              伝わる形へ。
            </h2>
            <p className="mt-6 text-sm leading-7 text-ink/62 sm:text-base sm:leading-8">
              写真家として14年、人物撮影、企業撮影、プロフィール撮影、家族写真、スポーツ撮影に対応してきました。現在は、企業向けの撮影、HP/SNS用素材撮影、プロフィール撮影、ドローン撮影を中心に、熊本県内の企業・店舗・個人事業主の発信を支える撮影を行っています。
            </p>
            <p className="mt-5 text-sm leading-7 text-ink/62 sm:text-base sm:leading-8">
              二等無人航空機操縦士として、地上からの写真・動画だけでなく、ドローンによる空撮にも対応します。人や企業の魅力が、必要な相手にきちんと伝わることを大切にしています。
            </p>
            <dl className="mt-10 grid gap-px bg-ink/10">
              {[
                ["代表", "平山潤一"],
                ["拠点", "熊本県"],
                ["活動", "写真家として14年"],
                ["資格", "二等無人航空機操縦士"],
                ["対応", "人物撮影 / 企業撮影 / プロフィール撮影 / 家族写真 / スポーツ撮影 / 動画撮影 / ドローン撮影"],
                ["対象", "企業 / 店舗 / 個人事業主 / 個人のお客様"],
              ].map(([label, value]) => (
                <div key={label} className="grid gap-2 bg-stone py-4 sm:grid-cols-[8rem_1fr]">
                  <dt className="text-sm text-ink/45">{label}</dt>
                  <dd className="text-sm font-medium">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center gap-3 border border-ink/15 px-5 py-3 text-sm font-medium tracking-[0.1em] text-ink/62 transition hover:border-ink hover:text-ink"
              >
                <Instagram aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
                Instagram
              </a>
            </div>
            <div className="mt-6">
              <CtaButton />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
