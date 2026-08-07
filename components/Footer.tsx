"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { Logo } from "./Logo";

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-neutral-100 bg-neutral-50 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-5 text-center md:flex-row md:justify-between md:text-start">
        <Logo />
        <p className="text-sm font-medium text-neutral-500">{t.footer.tagline}</p>
        <p className="text-sm text-neutral-400">
          © {year} Rollit. {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}
