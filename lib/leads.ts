import { supabase } from "./supabaseClient";
import type { ScooterUsage } from "./content";

export type Lead = {
  name: string;
  email: string;
  age?: number;
  city?: string;
  scooterUsage: ScooterUsage;
  scooterModel?: string;
  lang?: string;
};

export async function saveLead(lead: Lead): Promise<void> {
  const row: Record<string, unknown> = {
    name: lead.name,
    email: lead.email,
    age: lead.age ?? null,
    city: lead.city || null,
    scooter_usage: lead.scooterUsage,
    lang: lead.lang || null,
  };
  if (lead.scooterModel) row.scooter_model = lead.scooterModel;

  let { error } = await supabase.from("leads").insert(row);

  // If the scooter_model column hasn't been added in Supabase yet, still save the rest of the lead.
  if (error && "scooter_model" in row && /scooter_model/.test(error.message)) {
    console.error("leads: scooter_model column missing, saving without it");
    delete row.scooter_model;
    ({ error } = await supabase.from("leads").insert(row));
  }

  if (error) {
    throw new Error(`Failed to save lead: ${error.message}`);
  }
}
