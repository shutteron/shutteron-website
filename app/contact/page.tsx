import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";

export const metadata: Metadata = {
  title: "お問い合わせ",
  description:
    "熊本での写真撮影、企業撮影、プロフィール撮影、HP用写真撮影、SNS素材撮影、ドローン撮影の相談はこちら。撮影内容が決まっていない段階でもご相談いただけます。",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "お問い合わせ｜瞬響 - shutter on -",
    description:
      "熊本の写真撮影・動画撮影・ドローン撮影について、撮影内容や希望時期、撮影場所から相談できます。",
    type: "website",
    url: "/contact",
    images: [
      {
        url: "/images/ogp.jpg",
        width: 1200,
        height: 630,
        alt: "お問い合わせ｜瞬響 - shutter on -",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "お問い合わせ｜瞬響 - shutter on -",
    description:
      "熊本の写真撮影・動画撮影・ドローン撮影について、撮影内容や希望時期、撮影場所から相談できます。",
    images: ["/images/ogp.jpg"],
  },
};

const mailtoHref =
  "mailto:jun1093.photo@gmail.com?subject=%E6%92%AE%E5%BD%B1%E7%9B%B8%E8%AB%87%E3%81%AE%E3%81%8A%E5%95%8F%E3%81%84%E5%90%88%E3%82%8F%E3%81%9B";

const shootingOptions = [
  "企業、店舗撮影",
  "プロフィール撮影",
  "HP/SNS用素材撮影",
  "ドローン撮影",
  "動画撮影",
  "家族写真、記念写真",
  "スポーツ撮影",
  "その他",
];

export default function ContactPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Contact"
        title="お問い合わせ"
        description="撮影内容がまだ決まっていなくても大丈夫です。必要な写真や動画の使い道から一緒に整理します。"
      />
      <section className="bg-stone px-5 py-14 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <aside>
            <p className="text-xs uppercase tracking-[0.26em] text-ink/45 sm:tracking-[0.34em]">Examples</p>
            <h2 className="mt-5 font-serif text-[1.9rem] leading-tight sm:text-4xl">
              こんな相談から
              <br />
              始められます。
            </h2>
            <div className="mt-7 grid gap-px bg-ink/10">
              {[
                "会社や店舗のHPに使う写真を撮りたい",
                "SNS投稿用の写真素材をまとめて用意したい",
                "代表者やスタッフのプロフィール写真を整えたい",
                "施設や土地をドローンで撮影したい",
                "写真とあわせて短い動画も撮りたい",
                "家族写真や記念写真を相談したい",
              ].map((item) => (
                <p key={item} className="bg-stone px-4 py-4 text-sm leading-7 text-ink/64 sm:px-5">
                  {item}
                </p>
              ))}
            </div>
            <div className="mt-7 bg-white p-5 sm:p-6">
              <p className="text-sm leading-7 text-ink/64">
                フォーム送信機能は現在準備中です。お急ぎの場合は、メールにて撮影内容・希望時期・撮影場所をご連絡ください。
              </p>
              <a
                className="mt-5 inline-flex min-h-14 w-full items-center justify-center bg-ink px-5 py-4 text-sm font-medium tracking-[0.1em] text-white transition hover:bg-ink/82 sm:w-auto sm:px-6 sm:tracking-[0.14em]"
                href={mailtoHref}
              >
                メールで相談する
              </a>
              <p className="mt-3 text-xs leading-6 text-ink/46">宛先: jun1093.photo@gmail.com</p>
            </div>
          </aside>

          {/* 仮実装: 現時点では送信処理は未接続です。フォーム送信先の実装時に action/method を差し替えてください。 */}
          <form className="grid gap-6" action="#" method="post">
            <div className="grid gap-6 sm:grid-cols-2">
              {[
                ["お名前", "name", "text", "例: 平山 太郎"],
                ["会社名、屋号", "company", "text", "例: 株式会社サンプル"],
                ["メールアドレス", "email", "email", "example@example.com"],
                ["電話番号", "tel", "tel", "090-0000-0000"],
                ["撮影希望時期", "schedule", "text", "例: 7月中旬、未定"],
                ["撮影場所", "location", "text", "例: 熊本市内の店舗"],
              ].map(([label, name, type, placeholder]) => (
                <label key={name} className="grid gap-3 text-sm font-medium">
                  {label}
                  <input
                    className="min-h-14 w-full border border-ink/15 bg-white px-4 py-3 text-base outline-none transition focus:border-ink"
                    name={name}
                    placeholder={placeholder}
                    type={type}
                  />
                </label>
              ))}
            </div>

            <fieldset className="grid gap-3">
              <legend className="text-sm font-medium">希望する撮影内容</legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {shootingOptions.map((option) => (
                  <label
                    key={option}
                  className="flex min-h-14 items-center gap-3 border border-ink/12 bg-white px-4 py-3 text-sm leading-6 text-ink/72"
                  >
                    <input className="h-4 w-4 accent-ink" name="shootingType" type="checkbox" value={option} />
                    {option}
                  </label>
                ))}
              </div>
            </fieldset>

            <label className="grid gap-3 text-sm font-medium">
              相談内容
              <textarea
                className="min-h-44 border border-ink/15 bg-white px-4 py-4 text-base outline-none transition focus:border-ink"
                name="message"
                placeholder="例: 店舗のHPリニューアルに合わせて、外観、内観、スタッフ、商品写真を撮影したい。SNSでも使える素材も相談したい。"
              />
            </label>
            <button
              className="min-h-14 bg-ink px-5 py-4 text-sm font-medium tracking-[0.1em] text-white transition hover:bg-ink/82 sm:px-6 sm:tracking-[0.14em]"
              type="submit"
            >
              相談内容を送信する
            </button>
            <p className="text-xs leading-6 text-ink/46">
              フォーム送信機能は現在準備中です。お急ぎの場合は、メールにて撮影内容・希望時期・撮影場所をご連絡ください。
            </p>
            <a
              className="inline-flex min-h-14 items-center justify-center border border-ink px-5 py-4 text-sm font-medium tracking-[0.1em] text-ink transition hover:bg-ink hover:text-white sm:px-6 sm:tracking-[0.14em]"
              href={mailtoHref}
            >
              メールで相談する
            </a>
          </form>
        </div>
      </section>
    </main>
  );
}
