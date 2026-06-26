import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Building2, CircleDollarSign, Images, Plane, UserRound, Video } from "lucide-react";
import { CtaButton } from "@/components/CtaButton";

export const metadata: Metadata = {
  title: {
    absolute: "瞬響 - shutter on -｜熊本の写真撮影・動画撮影・ドローン撮影",
  },
  description:
    "熊本を拠点に、写真撮影・動画撮影・ドローン撮影で企業や人の魅力を伝える「瞬響 - shutter on -」の公式HPです。熊本 企業撮影、プロフィール撮影、HP用写真撮影、SNS素材撮影の相談を受け付けています。",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "瞬響 - shutter on -｜熊本の写真撮影・動画撮影・ドローン撮影",
    description:
      "熊本を拠点に、企業・店舗撮影、プロフィール撮影、HP/SNS用素材撮影、動画撮影、ドローン撮影を行う公式HPです。",
    type: "website",
    url: "/",
    images: [
      {
        url: "/images/ogp.jpg",
        width: 1200,
        height: 630,
        alt: "瞬響 - shutter on -｜熊本の写真撮影・動画撮影・ドローン撮影",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "瞬響 - shutter on -｜熊本の写真撮影・動画撮影・ドローン撮影",
    description:
      "熊本を拠点に、企業・店舗撮影、プロフィール撮影、HP/SNS用素材撮影、動画撮影、ドローン撮影を行う公式HPです。",
    images: ["/images/ogp.jpg"],
  },
};

const services = [
  {
    title: "企業・店舗向けビジュアル撮影",
    body: "店舗、オフィス、スタッフ、商品、サービスの印象を整理し、HPや採用、広報に使いやすい写真へ落とし込みます。",
    icon: Building2,
  },
  {
    title: "プロフィール撮影",
    body: "経営者、個人事業主、講師、士業など、仕事の信頼感と人柄が自然に伝わるプロフィール写真を撮影します。",
    icon: UserRound,
  },
  {
    title: "HP/SNS用素材撮影",
    body: "投稿やページ更新に使える写真素材をまとめて撮影。季節感、仕事風景、商品、空間の魅力を蓄積できます。",
    icon: Images,
  },
  {
    title: "ドローン撮影",
    body: "二等無人航空機操縦士として、施設、店舗、土地、イベントなどを空から捉え、規模感や立地の魅力を伝えます。",
    icon: Plane,
  },
  {
    title: "動画撮影",
    body: "写真だけでは伝わりにくい動き、空気感、仕事の流れを、HPやSNSで使いやすい動画素材として撮影します。",
    icon: Video,
  },
  {
    title: "家族写真・記念写真",
    body: "家族の節目、日常、記念日の空気を、構えすぎず自然に残します。個人のお客様からのご相談にも対応します。",
    icon: UserRound,
  },
];

const works = [
  ["Business", "企業・店舗向け", "/images/business/business-01.jpg", "object-center"],
  ["Portrait", "プロフィール", "/images/portrait/portrait-01.jpg", "object-[50%_28%]"],
  ["Drone", "空撮・動画", "/images/drone/drone-01.jpg", "object-center"],
];

export default function Home() {
  return (
    <main>
      <section className="relative min-h-[100svh] overflow-hidden bg-ink text-white">
        <Image
          src="/images/hero/main.jpg"
          alt="カメラとドローン撮影を想起させる瞬響のキービジュアル"
          fill
          priority
          className="object-cover object-[62%_50%] opacity-92 sm:object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,8,8,0.9),rgba(8,8,8,0.62)_42%,rgba(8,8,8,0.14)_74%,rgba(8,8,8,0.02))]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,8,0.58),transparent_24%,rgba(8,8,8,0.14)_58%,rgba(8,8,8,0.82))]" />

        <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-5 pb-8 pt-24 sm:px-8 lg:pb-16">
          <div className="max-w-[56rem] [text-shadow:0_2px_24px_rgba(0,0,0,0.58)]">
            <p className="text-[11px] uppercase tracking-[0.24em] text-white/58 sm:text-xs sm:tracking-[0.36em]">
              Junichi Hirayama / Kumamoto
            </p>
            <h1 className="mt-5 font-serif text-[2.22rem] leading-[1.16] sm:text-6xl lg:text-7xl">
              <span className="hidden sm:inline">
                人と企業の魅力を、
                <br />
                写真・動画・ドローンで
                <br />
                伝わる形にする。
              </span>
              <span className="sm:hidden">
                人と企業の魅力を、
                <br />
                写真・動画・
                <br />
                ドローンで
                <br />
                伝わる形にする。
              </span>
            </h1>
            <p className="mt-6 max-w-[40rem] text-sm leading-7 text-white/76 sm:text-lg sm:leading-8">
              瞬響 - shutter on - は、熊本を拠点に活動する写真家・ドローンパイロット 平山潤一の公式HPです。写真家として14年、人物撮影、企業撮影、プロフィール撮影、家族写真、スポーツ撮影に対応しています。
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <CtaButton variant="light" />
              <Link
                href="/works"
                className="inline-flex min-h-14 items-center justify-center border border-white/28 px-5 py-4 text-sm font-medium tracking-[0.1em] text-white transition hover:border-white sm:px-6 sm:tracking-[0.14em]"
              >
                用途別の作品を見る
              </Link>
            </div>
          </div>

          <div className="mt-9 grid gap-px bg-white/12 sm:grid-cols-3 lg:max-w-3xl">
            {["写真家として14年", "熊本拠点", "二等無人航空機操縦士"].map((item) => (
              <div key={item} className="bg-ink/72 px-4 py-3 text-xs tracking-[0.12em] text-white/70 sm:px-5 sm:py-4 sm:text-sm sm:tracking-[0.18em]">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-stone px-5 py-16 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-7 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-ink/45 sm:tracking-[0.34em]">Services</p>
              <h2 className="mt-5 font-serif text-[2rem] leading-tight sm:text-5xl">
                必要な写真を、
                <br />
                使える形で整える。
              </h2>
            </div>
            <p className="max-w-2xl text-sm leading-7 text-ink/62 sm:text-base sm:leading-8 lg:justify-self-end">
              企業や店舗のHP、SNS、プロフィール、採用、広報に必要なビジュアルを、目的から整理して撮影します。写真、動画、ドローンを組み合わせ、伝えたい魅力が見る人に届く状態を目指します。
            </p>
          </div>

          <div className="mt-10 grid gap-px bg-ink/10 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <article key={service.title} className="bg-stone p-6 sm:p-9">
                  <Icon aria-hidden="true" className="h-7 w-7 text-ink/70" strokeWidth={1.4} />
                  <h3 className="mt-7 font-serif text-[1.45rem] leading-snug sm:text-2xl">{service.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-ink/60">{service.body}</p>
                  <Link
                    href="/services"
                    className="mt-8 inline-flex text-sm font-medium tracking-[0.14em] underline underline-offset-8"
                  >
                    詳細を見る
                  </Link>
                </article>
              );
            })}
          </div>

          <div className="mt-10">
            <CtaButton />
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-16 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-ink/45 sm:tracking-[0.34em]">Works</p>
              <h2 className="mt-5 font-serif text-[2rem] leading-tight sm:text-5xl">作品事例</h2>
              <p className="mt-5 max-w-xl text-sm leading-7 text-ink/58">
                企業・店舗、プロフィール、ドローンなど、相談内容に近い撮影を選んで見られます。
              </p>
            </div>
            <Link href="/works" className="text-sm font-medium tracking-[0.14em] underline underline-offset-8">
              用途別に見る
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {works.map(([work, body, image, position], index) => (
              <article key={work} className="group">
                <div className="relative aspect-[4/3] overflow-hidden bg-ink">
                  <Image
                    src={image}
                    alt={`${body}の作品写真`}
                    fill
                    className={`object-cover ${position} transition duration-700 group-hover:scale-[1.035]`}
                    sizes="(min-width: 768px) 33vw, 100vw"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,8,0.02),rgba(8,8,8,0.24))]" />
                </div>
                <div className="border-b border-ink/10 py-5">
                  <p className="text-xs uppercase tracking-[0.28em] text-ink/38">Case {String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-3 font-serif text-2xl">{work}</h3>
                  <p className="mt-2 text-sm text-ink/54">{body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink px-5 py-16 text-white sm:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-white/45 sm:tracking-[0.34em]">Plans</p>
            <h2 className="mt-5 font-serif text-[2rem] leading-tight sm:text-5xl">
              小さな撮影から、
              <br />
              継続的な素材づくりまで。
            </h2>
            <p className="mt-6 max-w-xl text-sm leading-7 text-white/62 sm:text-base sm:leading-8">
              撮影料金は、内容、撮影時間、使用目的、納品点数、ドローン撮影の有無により変わります。まずは「何に使う写真・動画か」からご相談ください。
            </p>
          </div>
          <div className="grid gap-px bg-white/12">
            {[
              ["企業・店舗撮影", "内容によりお見積もり"],
              ["プロフィール撮影", "内容によりお見積もり"],
              ["ドローン・動画撮影", "内容によりお見積もり"],
            ].map(([label, price]) => (
              <div key={label} className="grid gap-3 bg-ink px-5 py-5 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-4 sm:px-8">
                <div className="flex items-center gap-3">
                  <CircleDollarSign aria-hidden="true" className="h-5 w-5 text-white/45" strokeWidth={1.4} />
                  <span className="font-medium">{label}</span>
                </div>
                <span className="text-sm text-white/62">{price}</span>
              </div>
            ))}
          </div>
          <div className="lg:col-span-2">
            <CtaButton variant="light">まずは内容を聞かせてください</CtaButton>
          </div>
        </div>
      </section>

      <section className="bg-stone px-5 py-16 sm:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="relative aspect-[4/5] overflow-hidden bg-[linear-gradient(145deg,#101010,#5f5f5b_58%,#e8e6df)] shadow-soft">
            <Image
              src="/images/profile/junichi.jpg"
              alt="瞬響 - shutter on - 代表 平山潤一のプロフィール写真"
              fill
              className="object-cover object-[50%_20%]"
              sizes="(min-width: 1024px) 42vw, 100vw"
            />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-ink/45 sm:tracking-[0.34em]">Profile</p>
            <h2 className="mt-5 font-serif text-[2rem] leading-tight sm:text-5xl">
              瞬間の響きを、
              <br />
              伝わる資産へ。
            </h2>
            <p className="mt-6 text-sm leading-7 text-ink/62 sm:text-base sm:leading-8">
              代表の平山潤一は、熊本を拠点に活動する写真家・ドローンパイロットです。人物、企業、プロフィール、家族写真、スポーツまで、被写体の魅力が自然に伝わる撮影を大切にしています。
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <CtaButton />
              <Link
                href="/profile"
                className="inline-flex min-h-14 items-center justify-center border border-ink/18 px-5 py-4 text-sm font-medium tracking-[0.1em] transition hover:border-ink sm:px-6 sm:tracking-[0.14em]"
              >
                プロフィールを見る
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
