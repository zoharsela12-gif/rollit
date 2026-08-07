"use client";

import { useLanguage } from "@/lib/LanguageContext";

export function SharkBanner() {
  const { t } = useLanguage();

  return (
    <div id="sharks" className="w-full bg-rollit-ink py-2.5 text-center text-sm font-medium text-white">
      {t.sharkBanner}
    </div>
  );
}
