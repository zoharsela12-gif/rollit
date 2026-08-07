"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { LogoMark } from "./Logo";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-white">
      <div className="rollit-gradient rollit-diagonal absolute inset-x-0 top-0 -z-10 h-[65%] opacity-90" />
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-20 pt-14 md:grid-cols-2 md:pb-28 md:pt-20">
        <div>
          <span className="inline-block rounded-full bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-rollit-ink shadow-sm ring-1 ring-black/5">
            {t.hero.eyebrow}
          </span>
          <h1 className="mt-5 text-4xl font-extrabold leading-tight text-rollit-ink md:text-5xl">
            {t.hero.title}
          </h1>
          <p className="mt-5 max-w-xl text-lg text-neutral-800/90">
            {t.hero.subtitle}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#lead-form"
              className="rounded-full bg-rollit-ink px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:opacity-90"
            >
              {t.hero.ctaPrimary}
            </a>
            <a
              href="#solution"
              className="rounded-full border border-rollit-ink/20 bg-white/70 px-6 py-3 text-sm font-semibold text-rollit-ink transition hover:bg-white"
            >
              {t.hero.ctaSecondary}
            </a>
          </div>
          <div className="mt-8 inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1.5 text-xs font-semibold text-rollit-ink ring-1 ring-black/5">
            <span aria-hidden="true">✓</span>
            {t.hero.badge}
          </div>
        </div>
        <div className="flex justify-center md:justify-end">
          <div className="relative flex h-72 w-72 items-center justify-center rounded-[2.5rem] bg-white shadow-2xl ring-1 ring-black/5 md:h-96 md:w-96">
            <LogoMark className="h-40 w-40 object-contain md:h-52 md:w-52" />
          </div>
        </div>
      </div>
    </section>
  );
}
