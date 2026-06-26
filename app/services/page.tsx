import { Building2, Images, Plane, UsersRound, UserRound, Video } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";

export const metadata: Metadata = {
  title: "サービス紹介",
  description:
    "熊本を拠点に、企業・店舗撮影、プロフィール撮影、HP/SNS用素材撮影、動画撮影、ドローン撮影を行います。写真と映像で人や企業の魅力を伝わる形に整えます。",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "サービス紹介｜瞬響 - shutter on -",
    description:
      "熊本 写真撮影、熊本 企業撮影、熊本 プロフィール撮影、熊本 ドローン撮影に対応するサービス紹介です。",
    type: "website",
    url: "/services",
    images: [
      {
        url: "/images/ogp.jpg",
        width: 1200,
        height: 630,
        alt: "サービス紹介｜瞬響 - shutter on -",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "サービス紹介｜瞬響 - shutter on -",
    description:
      "熊本 写真撮影、熊本 企業撮影、熊本 プロフィール撮影、熊本 ドローン撮影に対応するサービス紹介です。",
    images: ["/images/ogp.jpg"],
  },
};

type Service = {
  title: string;
  body: string;
  icon: LucideIcon;
};

const services: Service[] = [
  {
    title: "企業・店舗向けビジュアル撮影",
    body: "店舗、オフィス、スタッフ、商品、サービスの印象を、HPや採用、広報で使いやすい写真として整えます。撮影前に用途を確認し、必要なカットを整理して進行します。",
    icon: Building2,
  },
  {
    title: "プロフィール撮影",
    body: "経営者、個人事業主、講師、士業など、仕事の信頼感と人柄が伝わる写真を撮影します。名刺、HP、SNS、講演資料などで使いやすい見せ方を考えます。",
    icon: UserRound,
  },
  {
    title: "HP/SNS用素材撮影",
    body: "投稿やページ更新に使える写真素材をまとめて撮影します。仕事風景、商品、空間、手元、季節感のあるカットなど、発信を続けやすい素材を残します。",
    icon: Images,
  },
  {
    title: "ドローン撮影",
    body: "二等無人航空機操縦士として、施設、店舗、土地、イベントなどを空撮します。地上の写真だけでは伝わりにくい広がりや立地、規模感を表現します。",
    icon: Plane,
  },
  {
    title: "動画撮影",
    body: "HPやSNSで使う短尺動画、店舗紹介、サービス紹介などに対応します。写真とあわせて撮影することで、静止画では伝わりにくい空気感や動きを補います。",
    icon: Video,
  },
  {
    title: "家族写真・記念写真",
    body: "家族の節目、記念日、日常の空気を自然に残します。長く見返せる写真として、表情や距離感を大切に撮影します。",
    icon: UsersRound,
  },
];

export default function ServicesPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Services"
        title="サービス紹介"
        description="熊本を拠点に、企業・店舗・個人事業主の発信に必要な写真、動画、ドローン撮影を行います。人物撮影、企業撮影、プロフィール撮影、家族写真、スポーツ撮影まで対応しています。"
      />
      <section className="bg-stone px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-px bg-ink/10 md:grid-cols-2">
          {services.map(({ title, body, icon: Icon }) => (
            <article key={title} className="bg-stone p-7 sm:p-10">
              <Icon aria-hidden="true" className="h-7 w-7 text-ink/70" strokeWidth={1.4} />
              <h2 className="mt-8 font-serif text-2xl leading-snug">{title}</h2>
              <p className="mt-5 text-sm leading-7 text-ink/62">{body}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-white px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.34em] text-ink/45">Process</p>
            <h2 className="mt-5 font-serif text-3xl leading-tight sm:text-5xl">
              相談内容が曖昧でも、
              <br />
              目的から整理します。
            </h2>
          </div>
          <div className="grid gap-px bg-ink/10">
            {[
              "HPを新しくするので写真が必要",
              "SNS投稿用に店舗や仕事風景をまとめて撮りたい",
              "プロフィール写真をきちんと整えたい",
              "施設や土地をドローンで見せたい",
            ].map((item) => (
              <div key={item} className="bg-white px-5 py-5 text-sm leading-7 text-ink/68 sm:px-8">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
