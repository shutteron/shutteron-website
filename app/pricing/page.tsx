import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { CtaButton } from "@/components/CtaButton";

export const metadata: Metadata = {
  title: "料金・プラン",
  description:
    "熊本での写真撮影、プロフィール撮影、企業撮影、HP用写真撮影、SNS素材撮影、ドローン撮影の料金相談ページです。内容に応じてお見積もりします。",
  alternates: {
    canonical: "/pricing",
  },
  openGraph: {
    title: "料金・プラン｜瞬響 - shutter on -",
    description:
      "熊本の写真・動画・ドローン撮影について、撮影内容や使用目的に合わせてお見積もりします。",
    type: "website",
    url: "/pricing",
    images: [
      {
        url: "/images/ogp.jpg",
        width: 1200,
        height: 630,
        alt: "料金・プラン｜瞬響 - shutter on -",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "料金・プラン｜瞬響 - shutter on -",
    description:
      "熊本の写真・動画・ドローン撮影について、撮影内容や使用目的に合わせてお見積もりします。",
    images: ["/images/ogp.jpg"],
  },
};

const plans = [
  ["企業・店舗向け撮影", "内容によりお見積もり", "HP、採用、広報、SNSなど、使用目的に合わせて撮影範囲を整理します。"],
  ["プロフィール撮影", "内容によりお見積もり", "撮影場所、必要カット数、使用媒体に合わせてご提案します。"],
  ["HP/SNS用素材撮影", "内容によりお見積もり", "投稿やページ更新で使える素材を、半日・一日など必要量に合わせて撮影します。"],
  ["ドローン・動画撮影", "内容によりお見積もり", "撮影場所、飛行条件、動画尺、編集の有無を確認してお見積もりします。"],
];

export default function PricingPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Pricing"
        title="料金・プラン"
        description="撮影料金は、内容、撮影時間、納品点数、撮影場所、ドローン撮影や動画編集の有無によって変わります。断定的な一律料金ではなく、必要な範囲を伺ったうえでお見積もりします。"
      />
      <section className="bg-stone px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-5xl gap-px bg-ink/10">
          {plans.map(([title, price, body]) => (
            <article key={title} className="grid gap-4 bg-stone p-7 sm:grid-cols-[1fr_auto] sm:items-center sm:p-9">
              <div>
                <h2 className="font-serif text-2xl">{title}</h2>
                <p className="mt-4 text-sm leading-7 text-ink/62">{body}</p>
              </div>
              <p className="text-lg font-medium">{price}</p>
            </article>
          ))}
        </div>
        <div className="mx-auto mt-10 max-w-5xl">
          <p className="mb-6 text-sm leading-7 text-ink/62">
            まずは内容を聞かせてください。「概算だけ知りたい」「何を頼めばいいか分からない」という段階でも、撮影目的と使用先を伺いながら必要な内容を一緒に整理します。
          </p>
          <CtaButton>まずは内容を聞かせてください</CtaButton>
        </div>
      </section>
    </main>
  );
}
