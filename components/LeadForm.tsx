"use client";

import { useState, type FormEvent } from "react";
import { useLanguage } from "@/lib/LanguageContext";

type Status = "idle" | "submitting" | "success" | "error";

export function LeadForm() {
  const { t, lang } = useLanguage();
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const ageRaw = formData.get("age");
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      age: ageRaw ? Number(ageRaw) : undefined,
      city: String(formData.get("city") ?? ""),
      scooterUsage: String(formData.get("scooterUsage") ?? ""),
      lang,
    };

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="lead-form" className="bg-white py-20">
      <div className="mx-auto max-w-2xl px-5">
        <div className="rounded-3xl border border-neutral-200 p-8 shadow-lg md:p-10">
          <h2 className="text-3xl font-extrabold text-rollit-ink">
            {t.form.title}
          </h2>
          <p className="mt-2 text-neutral-600">{t.form.subtitle}</p>

          {status === "success" ? (
            <p className="mt-8 rounded-xl bg-rollit-lime/20 px-4 py-3 font-medium text-rollit-green-dark">
              {t.form.success}
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-neutral-700">
                  {t.form.name}
                </label>
                <input
                  name="name"
                  type="text"
                  required
                  placeholder={t.form.namePlaceholder}
                  className="w-full rounded-xl border border-neutral-300 px-4 py-2.5 outline-none transition focus:border-rollit-green focus:ring-2 focus:ring-rollit-lime/40"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-neutral-700">
                  {t.form.email}
                </label>
                <input
                  name="email"
                  type="email"
                  required
                  placeholder={t.form.emailPlaceholder}
                  className="w-full rounded-xl border border-neutral-300 px-4 py-2.5 outline-none transition focus:border-rollit-green focus:ring-2 focus:ring-rollit-lime/40"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium text-neutral-700">
                    {t.form.age}
                  </label>
                  <input
                    name="age"
                    type="number"
                    min={5}
                    max={110}
                    placeholder={t.form.agePlaceholder}
                    className="w-full rounded-xl border border-neutral-300 px-4 py-2.5 outline-none transition focus:border-rollit-green focus:ring-2 focus:ring-rollit-lime/40"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-neutral-700">
                    {t.form.city}
                  </label>
                  <input
                    name="city"
                    type="text"
                    placeholder={t.form.cityPlaceholder}
                    className="w-full rounded-xl border border-neutral-300 px-4 py-2.5 outline-none transition focus:border-rollit-green focus:ring-2 focus:ring-rollit-lime/40"
                  />
                </div>
              </div>

              <fieldset>
                <legend className="mb-2 block text-sm font-medium text-neutral-700">
                  {t.form.scooterUsageLabel}
                </legend>
                <div className="space-y-2">
                  {t.form.scooterUsageOptions.map((option) => (
                    <label
                      key={option.value}
                      className="flex items-center gap-2 rounded-xl border border-neutral-200 px-4 py-2.5 text-sm text-neutral-700 transition has-[:checked]:border-rollit-green has-[:checked]:bg-rollit-lime/10"
                    >
                      <input
                        type="radio"
                        name="scooterUsage"
                        value={option.value}
                        required
                        className="accent-[color:var(--rollit-green)]"
                      />
                      {option.label}
                    </label>
                  ))}
                </div>
              </fieldset>

              {status === "error" && (
                <p className="text-sm font-medium text-red-600">{t.form.error}</p>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full rounded-full bg-rollit-ink px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:opacity-90 disabled:opacity-60"
              >
                {status === "submitting" ? t.form.submitting : t.form.submit}
              </button>
              <p className="text-center text-xs text-neutral-500">
                {t.form.privacy}
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
