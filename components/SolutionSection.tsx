"use client";

import { useLanguage } from "@/lib/LanguageContext";

const icons = ["🛴", "🤏", "🏠", "🎨"];

export function SolutionSection() {
  const { t } = useLanguage();

  return (
    <section id="solution" className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold text-rollit-ink md:text-4xl">
            {t.solution.title}
          </h2>
          <p className="mt-3 text-lg text-neutral-600">{t.solution.subtitle}</p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {t.solution.points.map((point, i) => (
            <div
              key={point.title}
              className="flex gap-4 rounded-2xl p-6 ring-1 ring-neutral-100 transition hover:ring-rollit-lime"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl rollit-gradient text-xl">
                {icons[i % icons.length]}
              </div>
              <div>
                <h3 className="text-lg font-bold text-rollit-ink">{point.title}</h3>
                <p className="mt-1 text-neutral-600">{point.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
