"use client";

import { useLanguage } from "@/lib/LanguageContext";

const icons = ["🌱", "🛡️", "💰"];

export function WhySection() {
  const { t } = useLanguage();

  return (
    <section id="why" className="rollit-gradient py-20">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="text-3xl font-extrabold text-rollit-ink md:text-4xl">
          {t.why.title}
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {t.why.points.map((point, i) => (
            <div
              key={point.title}
              className="rounded-2xl bg-white/90 p-6 shadow-sm backdrop-blur"
            >
              <div className="text-3xl">{icons[i % icons.length]}</div>
              <h3 className="mt-3 text-lg font-bold text-rollit-ink">
                {point.title}
              </h3>
              <p className="mt-2 text-neutral-700">{point.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
