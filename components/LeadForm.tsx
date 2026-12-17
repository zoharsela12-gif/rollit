"use client";

import { useState, type FormEvent } from "react";
import { useLanguage } from "@/lib/LanguageContext";

type Status = "idle" | "submitting" | "success" | "duplicate" | "error";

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
      scooterModel: String(formData.get("scooterModel") ?? ""),
      lang,
    };

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.status === 409) {
        setStatus("duplicate");
        return;
      }
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success" || status === "duplicate") {
    return (
      <div className="formcard" id="lead-form">
        <p className="msg" role="status">
          {status === "success" ? t.form.success : t.form.duplicate}
        </p>
      </div>
    );
  }

  return (
    <form id="lead-form" className="formcard" onSubmit={handleSubmit}>
      <div className="two">
        <label>
          {t.form.name}
          <input name="name" type="text" required autoComplete="name" placeholder={t.form.namePlaceholder} />
        </label>
        <label>
          {t.form.email}
          <input name="email" type="email" required autoComplete="email" dir="ltr" placeholder={t.form.emailPlaceholder} />
        </label>
      </div>
      <div className="two">
        <label>
          {t.form.age}
          <input name="age" type="number" inputMode="numeric" min={5} max={110} placeholder={t.form.agePlaceholder} />
        </label>
        <label>
          {t.form.city}
          <input name="city" type="text" autoComplete="address-level2" placeholder={t.form.cityPlaceholder} />
        </label>
      </div>
      <label>
        {t.form.scooterUsageLabel}
        <select name="scooterUsage" required defaultValue="">
          <option value="" disabled>
            {t.form.scooterUsagePlaceholder}
          </option>
          {t.form.scooterUsageOptions.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </label>
      <label>
        {t.form.scooterModel}
        <input name="scooterModel" type="text" maxLength={80} placeholder={t.form.scooterModelPlaceholder} />
      </label>
      <button className="btn" type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? t.form.submitting : t.form.submit}
      </button>
      {status === "error" && (
        <p className="msg err" role="alert">
          {t.form.error}
        </p>
      )}
      <p className="fine">
        {t.form.privacy} <a href="/privacy">{t.footer.privacy}</a>
      </p>
    </form>
  );
}
