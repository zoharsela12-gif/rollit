import { supabase } from "./supabaseClient";
import type { ScooterUsage } from "./content";

export type Lead = {
  name: string;
  email: string;
  age?: number;
  city?: string;
  scooterUsage: ScooterUsage;
  lang?: string;
};

export async function saveLead(lead: Lead): Promise<void> {
  const { error } = await supabase.from("leads").insert({
    name: lead.name,
    email: lead.email,
    age: lead.age ?? null,
    city: lead.city || null,
    scooter_usage: lead.scooterUsage,
    lang: lead.lang || null,
  });

  if (error) {
    throw new Error(`Failed to save lead: ${error.message}`);
  }
}
