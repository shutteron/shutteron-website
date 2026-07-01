import Link from "next/link";
import { ArrowUpRight, Instagram } from "lucide-react";

const instagramUrl = "https://www.instagram.com/shutteron_photo/";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-white">
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="grid gap-10 border-y border-white/12 py-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-white/45 sm:tracking-[0.34em]">Contact</p>
            <h2 className="mt-5 max-w-2xl font-serif text-[2rem] leading-tight sm:text-5xl">
              撮影の目的から、
              <br />
              伝わる見せ方まで。
            </h2>
          </div>
          <div className="lg:justify-self-end">
            <Link
              href="/contact"
              className="inline-flex min-h-14 w-full items-center justify-center gap-3 bg-white px-5 py-4 text-sm font-medium tracking-[0.1em] text-ink transition hover:bg-mist sm:w-auto sm:px-6 sm:tracking-[0.16em]"
            >
              撮影の相談をする
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-5 text-sm text-white/52 sm:flex-row sm:items-center sm:justify-between">
          <p>瞬響 - shutter on -</p>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 transition hover:text-white"
            >
              <Instagram aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
              Instagram
            </a>
            <p>Kumamoto photo / movie / drone shooting</p>
          </div>
        </div>
      </section>
    </footer>
  );
}
