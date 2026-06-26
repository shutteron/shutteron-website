import { CtaButton } from "@/components/CtaButton";

type PageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageIntro({ eyebrow, title, description }: PageIntroProps) {
  return (
    <section className="bg-ink px-5 pb-10 pt-24 text-white sm:px-8 lg:pb-10 lg:pt-28">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs uppercase tracking-[0.26em] text-white/45 sm:tracking-[0.34em]">{eyebrow}</p>
        <div className="mt-6 grid gap-7 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <h1 className="font-serif text-[2.05rem] leading-tight sm:text-5xl">{title}</h1>
          <div>
            <p className="max-w-2xl text-sm leading-7 text-white/68 sm:text-base sm:leading-8">{description}</p>
            <div className="mt-8">
              <CtaButton variant="light" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
