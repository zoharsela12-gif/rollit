"use client";

import { useLanguage } from "@/lib/LanguageContext";

export function LanguageToggle() {
  const { lang, toggleLang } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLang}
      className="rounded-full border border-neutral-300 px-3 py-1.5 text-sm font-medium text-neutral-700 transition hover:border-rollit-green hover:text-rollit-green-dark"
      aria-label="Switch language"
    >
      {lang === "he" ? "EN" : "עברית"}
    </button>
  );
}
