import Link from "next/link";
import { Camera, Instagram, Menu } from "lucide-react";

const navigation = [
  { href: "/", label: "トップ" },
  { href: "/services", label: "サービス" },
  { href: "/works", label: "作品事例" },
  { href: "/pricing", label: "料金" },
  { href: "/profile", label: "プロフィール" },
  { href: "/contact", label: "お問い合わせ" },
];

const instagramUrl = "https://www.instagram.com/shutteron_photo/";

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/80 text-white backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-3" aria-label="瞬響 - shutter on -">
          <span className="grid h-9 w-9 place-items-center border border-white/30">
            <Camera aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
          </span>
          <span className="leading-none">
            <span className="block font-serif text-lg">瞬響</span>
            <span className="mt-1 block text-[10px] uppercase tracking-[0.22em] text-white/60 sm:tracking-[0.28em]">
              shutter on
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm text-white/72 lg:flex">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={instagramUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagramを開く"
            className="grid h-10 w-10 place-items-center border border-white/20 text-white/70 transition hover:border-white/50 hover:text-white"
          >
            <Instagram aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
          </a>
          <Link
            href="/contact"
            className="hidden border border-white px-4 py-2 text-xs font-medium tracking-[0.16em] transition hover:bg-white hover:text-ink sm:inline-flex"
          >
            撮影の相談をする
          </Link>
          <details className="group lg:hidden">
            <summary
              className="grid h-11 w-11 cursor-pointer list-none place-items-center border border-white/20 [&::-webkit-details-marker]:hidden"
              aria-label="メニューを開く"
            >
              <Menu aria-hidden="true" className="h-5 w-5" strokeWidth={1.5} />
            </summary>
            <nav className="absolute inset-x-0 top-16 border-b border-white/10 bg-ink px-5 py-5 shadow-soft">
              <div className="grid gap-px bg-white/10">
                {navigation.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="bg-ink px-4 py-4 text-sm tracking-[0.12em] text-white/78"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <Link
                href="/contact"
                className="mt-4 flex items-center justify-center border border-white bg-white px-5 py-4 text-sm font-medium tracking-[0.14em] text-ink"
              >
                撮影の相談をする
              </Link>
              <a
                href={instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-3 flex min-h-12 items-center justify-center gap-3 border border-white/18 px-5 py-3 text-sm tracking-[0.12em] text-white/72"
              >
                <Instagram aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
                Instagram
              </a>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
