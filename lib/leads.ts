import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import type { ScooterUsage } from "./content";

export type Lead = {
  name: string;
  email: string;
  age?: number;
  city?: string;
  scooterUsage: ScooterUsage;
  lang?: string;
  createdAt: string;
};

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "leads.json");

// Local JSON-file store for early development. Swap this module's internals
// for a Supabase insert (`supabase.from("leads").insert(lead)`) once the
// project is ready to persist leads centrally — callers stay unchanged.
export async function saveLead(lead: Lead): Promise<void> {
  await mkdir(DATA_DIR, { recursive: true });

  let existing: Lead[] = [];
  try {
    const raw = await readFile(DATA_FILE, "utf-8");
    existing = JSON.parse(raw);
  } catch {
    existing = [];
  }

  existing.push(lead);
  await writeFile(DATA_FILE, JSON.stringify(existing, null, 2), "utf-8");
}
