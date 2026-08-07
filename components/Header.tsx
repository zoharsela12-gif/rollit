"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { Logo } from "./Logo";
import { LanguageToggle } from "./LanguageToggle";

export function Header() {
  const { t } = useLanguage();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-neutral-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Logo />
        <nav className="hidden items-center gap-6 text-sm font-medium text-neutral-700 md:flex">
          <a href="#solution" className="transition hover:text-rollit-green-dark">
            {t.nav.how}
          </a>
          <a href="#why" className="transition hover:text-rollit-green-dark">
            {t.nav.why}
          </a>
          <a href="#sharks" className="transition hover:text-rollit-green-dark">
            {t.nav.sharks}
          </a>
        </nav>
        <div className="flex items-center gap-3">
          <LanguageToggle />
          <a
            href="#lead-form"
            className="rounded-full rollit-gradient px-4 py-2 text-sm font-semibold text-rollit-ink shadow-sm transition hover:opacity-90"
          >
            {t.nav.cta}
          </a>
        </div>
      </div>
    </header>
  );
}
