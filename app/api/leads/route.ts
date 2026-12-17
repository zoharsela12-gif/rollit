import { NextRequest, NextResponse } from "next/server";
import { saveLead, type Lead } from "@/lib/leads";
import { sendLeadEmails } from "@/lib/mail";
import type { ScooterUsage } from "@/lib/content";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SCOOTER_USAGE_VALUES: ScooterUsage[] = ["primary", "secondary", "shared", "none"];

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { name, email, age, city, scooterUsage, scooterModel, lang } = body as Record<string, unknown>;

  if (typeof name !== "string" || name.trim().length === 0) {
    return NextResponse.json({ error: "Name is required" }, { status: 400 });
  }
  if (typeof email !== "string" || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Valid email is required" }, { status: 400 });
  }
  if (
    typeof scooterUsage !== "string" ||
    !SCOOTER_USAGE_VALUES.includes(scooterUsage as ScooterUsage)
  ) {
    return NextResponse.json({ error: "Valid scooter usage is required" }, { status: 400 });
  }
  if (age !== undefined && age !== null && (typeof age !== "number" || !Number.isFinite(age))) {
    return NextResponse.json({ error: "Age must be a number" }, { status: 400 });
  }

  const lead: Lead = {
    name: name.trim(),
    email: email.trim().toLowerCase(),
    age: typeof age === "number" ? age : undefined,
    city: typeof city === "string" ? city.trim() : undefined,
    scooterModel: typeof scooterModel === "string" ? scooterModel.trim().slice(0, 80) : undefined,
    scooterUsage: scooterUsage as ScooterUsage,
    lang: typeof lang === "string" ? lang : undefined,
  };

  try {
    await saveLead(lead);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    if (message.includes("duplicate key")) {
      return NextResponse.json({ error: "Email already registered" }, { status: 409 });
    }
    // TEMP: surfacing the real error to diagnose the production 500 — revert once fixed.
    return NextResponse.json({ error: "Failed to save lead", detail: message }, { status: 500 });
  }

  await sendLeadEmails(lead);

  return NextResponse.json({ ok: true }, { status: 201 });
}
