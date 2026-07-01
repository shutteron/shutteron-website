import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { ArrowUpRight } from "lucide-react";
import { PageIntro } from "@/components/PageIntro";

export const metadata: Metadata = {
  title: "作品事例",
  description:
    "瞬響 - shutter on - の作品事例ページです。熊本の企業撮影、プロフィール撮影、HP用写真撮影、SNS素材撮影、ドローン撮影、スポーツ撮影の見せ方をご覧いただけます。",
  alternates: {
    canonical: "/works",
  },
  openGraph: {
    title: "作品事例｜瞬響 - shutter on -",
    description:
      "熊本の企業・店舗撮影、プロフィール撮影、HP/SNS素材撮影、ドローン撮影の作品カテゴリを紹介します。",
    type: "website",
    url: "/works",
    images: [
      {
        url: "/images/ogp.jpg",
        width: 1200,
        height: 630,
        alt: "作品事例｜瞬響 - shutter on -",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "作品事例｜瞬響 - shutter on -",
    description:
      "熊本の企業・店舗撮影、プロフィール撮影、HP/SNS素材撮影、ドローン撮影の作品カテゴリを紹介します。",
    images: ["/images/ogp.jpg"],
  },
};

type WorkCategory = {
  id: string;
  label: string;
  description: string;
  usage: string;
  singleImageClass: string;
  galleryImageClass: string;
  images: WorkImage[];
};

type WorkImage = {
  src: string;
  alt: string;
  position?: string;
};

const workCategories: WorkCategory[] = [
  {
    id: "business",
    label: "企業・店舗撮影",
    description: "会社やお店の印象を、HP・採用・広報で使いやすい写真に整えます。",
    usage: "HP / 採用 / 会社案内 / SNS",
    singleImageClass: "aspect-[3/2] max-w-5xl",
    galleryImageClass: "aspect-[3/2]",
    images: [
      { src: "/images/business/business-01.jpg", alt: "企業・店舗撮影 01" },
      { src: "/images/business/business-02.jpg", alt: "企業・店舗撮影 02" },
      { src: "/images/business/business-03.jpg", alt: "企業・店舗撮影 03" },
      { src: "/images/business/business-04.jpg", alt: "企業・店舗撮影 04" },
      { src: "/images/business/business-05.jpg", alt: "企業・店舗撮影 05" },
    ],
  },
  {
    id: "portrait",
    label: "プロフィール撮影",
    description: "経営者、個人事業主、講師、士業など、仕事の信頼感と人柄が伝わる写真を撮影します。",
    usage: "プロフィール / SNS / 名刺 / 登壇資料",
    singleImageClass: "aspect-[4/5] max-w-3xl",
    galleryImageClass: "aspect-[4/5]",
    images: [
      { src: "/images/portrait/portrait-01.jpg", alt: "プロフィール撮影 01", position: "object-[50%_28%]" },
      { src: "/images/portrait/portrait-02.jpg", alt: "プロフィール撮影 02", position: "object-[50%_28%]" },
      { src: "/images/portrait/portrait-03.jpg", alt: "プロフィール撮影 03", position: "object-[50%_28%]" },
      { src: "/images/portrait/portrait-04.jpg", alt: "プロフィール撮影 04", position: "object-[50%_28%]" },
      { src: "/images/portrait/portrait-05.jpg", alt: "プロフィール撮影 05", position: "object-[50%_28%]" },
    ],
  },
  {
    id: "materials",
    label: "HP/SNS素材撮影",
    description: "Web更新やSNS発信に使いやすい素材を、あとから選びやすい形で残します。",
    usage: "Instagram / Web更新 / 告知 / 商品紹介",
    singleImageClass: "aspect-[3/2] max-w-5xl",
    galleryImageClass: "aspect-[3/2]",
    images: [
      { src: "/images/materials/materials-01.jpg", alt: "HP/SNS素材撮影 01" },
      { src: "/images/materials/materials-02.jpg", alt: "HP/SNS素材撮影 02" },
      { src: "/images/materials/materials-03.jpg", alt: "HP/SNS素材撮影 03" },
      { src: "/images/materials/materials-04.jpg", alt: "HP/SNS素材撮影 04" },
      { src: "/images/materials/materials-05.jpg", alt: "HP/SNS素材撮影 05" },
    ],
  },
  {
    id: "drone",
    label: "ドローン撮影",
    description: "地上の写真では伝わりにくい広がりや立地、スケールを空から見せます。",
    usage: "HP / 不動産 / 施設紹介 / 観光PR",
    singleImageClass: "aspect-[3/2] max-w-5xl",
    galleryImageClass: "aspect-[3/2]",
    images: [
      { src: "/images/drone/drone-01.jpg", alt: "ドローン撮影 01" },
      { src: "/images/drone/drone-02.jpg", alt: "ドローン撮影 02" },
      { src: "/images/drone/drone-03.jpg", alt: "ドローン撮影 03" },
      { src: "/images/drone/drone-04.jpg", alt: "ドローン撮影 04" },
      { src: "/images/drone/drone-05.jpg", alt: "ドローン撮影 05" },
    ],
  },
  {
    id: "family",
    label: "家族写真・記念写真",
    description: "節目や日常の空気を、構えすぎない自然な写真として残します。",
    usage: "記念日 / 家族写真 / アルバム",
    singleImageClass: "aspect-[3/2] max-w-5xl",
    galleryImageClass: "aspect-[3/2]",
    images: [
      { src: "/images/family/family-01.jpg", alt: "家族写真・記念写真 01" },
      { src: "/images/family/family-02.jpg", alt: "家族写真・記念写真 02" },
      { src: "/images/family/family-03.jpg", alt: "家族写真・記念写真 03" },
      { src: "/images/family/family-04.jpg", alt: "家族写真・記念写真 04" },
      { src: "/images/family/family-05.jpg", alt: "家族写真・記念写真 05" },
    ],
  },
  {
    id: "sports",
    label: "スポーツ撮影",
    description: "試合や大会の動き、熱量、チームの空気を逃さず残します。",
    usage: "大会記録 / 広報 / SNS / チーム紹介",
    singleImageClass: "aspect-[3/2] max-w-5xl",
    galleryImageClass: "aspect-[3/2]",
    images: [
      { src: "/images/sports/sports-01.jpg", alt: "スポーツ撮影 01" },
      { src: "/images/sports/sports-02.jpg", alt: "スポーツ撮影 02" },
      { src: "/images/sports/sports-03.jpg", alt: "スポーツ撮影 03" },
      { src: "/images/sports/sports-04.jpg", alt: "スポーツ撮影 04" },
      { src: "/images/sports/sports-05.jpg", alt: "スポーツ撮影 05" },
    ],
  },
];

function publicImageExists(src: string) {
  return existsSync(join(process.cwd(), "public", src.replace(/^\//, "")));
}

function WorkGallery({ category }: { category: WorkCategory }) {
  const visibleImages = category.images.filter((image) => publicImageExists(image.src));

  if (visibleImages.length === 0) {
    return null;
  }

  if (visibleImages.length === 1) {
    const [image] = visibleImages;

    return (
      <figure
        className={`group relative mt-8 w-full overflow-hidden bg-[linear-gradient(135deg,#ececea,#d7d7d2)] lg:mt-10 ${category.singleImageClass}`}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          className={`object-cover ${image.position ?? "object-center"} transition duration-700 group-hover:scale-[1.02]`}
          sizes="(min-width: 1024px) 960px, 100vw"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,8,0),rgba(8,8,8,0.1))]" />
      </figure>
    );
  }

  return (
    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-10 lg:gap-5">
      {visibleImages.map((image) => (
        <figure
          key={image.src}
          className={`group relative overflow-hidden bg-[linear-gradient(135deg,#ececea,#d7d7d2)] ${category.galleryImageClass}`}
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            className={`object-cover ${image.position ?? "object-center"} transition duration-700 group-hover:scale-[1.02]`}
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,8,0),rgba(8,8,8,0.08))]" />
        </figure>
      ))}
    </div>
  );
}

export default function WorksPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Works"
        title="作品事例"
        description="企業・店舗、プロフィール、HP/SNS素材、ドローン、家族写真、スポーツ撮影をカテゴリ別に整理しました。用途に近い撮影からご覧ください。"
      />
      <section className="bg-white px-5 pb-16 pt-8 sm:px-8 lg:pb-24 lg:pt-14">
        <div className="mx-auto max-w-7xl">
          <nav aria-label="作品カテゴリ" className="grid grid-cols-2 gap-2 border-y border-ink/10 py-4 sm:flex sm:flex-wrap">
            {workCategories.map((category) => (
              <Link
                key={category.id}
                href={`/works#${category.id}`}
                className="flex min-h-11 items-center justify-center border border-ink/12 px-3 py-2 text-center text-xs leading-5 tracking-[0.08em] text-ink/62 transition hover:border-ink hover:text-ink sm:shrink-0 sm:px-4 sm:tracking-[0.12em]"
              >
                {category.label}
              </Link>
            ))}
          </nav>

          <div className="mt-10 grid gap-14 lg:mt-12 lg:gap-24">
            {workCategories.map((category) => (
              <section key={category.id} id={category.id} className="scroll-mt-24 border-t border-ink/10 pt-10 lg:pt-14">
                <div className="max-w-3xl">
                  <p className="text-xs uppercase tracking-[0.26em] text-ink/38 sm:tracking-[0.32em]">{category.id}</p>
                  <h2 className="mt-3 font-serif text-[1.9rem] leading-tight sm:text-4xl">{category.label}</h2>
                  <p className="mt-5 text-sm leading-7 text-ink/58 sm:text-base sm:leading-8">{category.description}</p>
                  <p className="mt-5 text-xs leading-6 tracking-[0.08em] text-ink/42 sm:tracking-[0.14em]">用途例: {category.usage}</p>
                </div>

                <WorkGallery category={category} />

                <div className="mt-7">
                  <Link
                    href={`/contact?category=${category.id}`}
                    className="inline-flex min-h-14 w-full items-center justify-center gap-3 bg-ink px-5 py-4 text-sm font-medium tracking-[0.1em] text-white transition hover:bg-ink/82 sm:w-auto sm:px-6 sm:tracking-[0.12em]"
                  >
                    この撮影について相談する
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
                  </Link>
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
