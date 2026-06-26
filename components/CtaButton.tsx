import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type CtaButtonProps = {
  href?: string;
  variant?: "light" | "dark";
  children?: ReactNode;
};

export function CtaButton({
  href = "/contact",
  variant = "dark",
  children = "撮影の相談をする",
}: CtaButtonProps) {
  const styles =
    variant === "light"
      ? "border-white bg-white text-ink hover:bg-transparent hover:text-white"
      : "border-ink bg-ink text-white hover:bg-transparent hover:text-ink";

  return (
    <Link
      href={href}
      className={`inline-flex min-h-14 w-full items-center justify-center gap-3 border px-5 py-4 text-sm font-medium tracking-[0.1em] transition sm:w-auto sm:px-6 sm:tracking-[0.14em] ${styles}`}
    >
      {children}
      <ArrowUpRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
    </Link>
  );
}
