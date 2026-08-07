"use client";

import { useLanguage } from "@/lib/LanguageContext";

export function ProblemSection() {
  const { t } = useLanguage();

  return (
    <section className="bg-neutral-50 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold text-rollit-ink md:text-4xl">
            {t.problem.title}
          </h2>
          <p className="mt-3 text-lg text-neutral-600">{t.problem.subtitle}</p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {t.problem.points.map((point) => (
            <div
              key={point.title}
              className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm"
            >
              <h3 className="text-lg font-bold text-rollit-ink">{point.title}</h3>
              <p className="mt-2 text-neutral-600">{point.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
