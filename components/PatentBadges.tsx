"use client";

import { useLanguage } from "@/lib/LanguageContext";

const flags: Record<string, string> = {
  ישראל: "🇮🇱",
  "ארה״ב": "🇺🇸",
  בריטניה: "🇬🇧",
  גרמניה: "🇩🇪",
  סין: "🇨🇳",
  Israel: "🇮🇱",
  USA: "🇺🇸",
  UK: "🇬🇧",
  Germany: "🇩🇪",
  China: "🇨🇳",
};

export function PatentBadges() {
  const { t } = useLanguage();

  return (
    <section className="bg-neutral-50 py-16">
      <div className="mx-auto max-w-6xl px-5 text-center">
        <h2 className="text-2xl font-extrabold text-rollit-ink">
          {t.patents.title}
        </h2>
        <p className="mt-2 text-neutral-600">{t.patents.subtitle}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          {t.patents.countries.map((country) => (
            <span
              key={country}
              className="flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-700 shadow-sm"
            >
              <span aria-hidden="true">{flags[country] ?? "🌍"}</span>
              {country}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
