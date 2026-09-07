import { kvGet, kvSet } from "@/lib/redis";

export interface LeadRecord {
  id: string;
  type: "contact" | "support" | "career" | "facebook";
  source: string;
  createdAt: string;
  payload: Record<string, unknown>;
}

const KV_KEY = "leads:inbox";

async function readLeads(): Promise<LeadRecord[]> {
  try {
    const leads = await kvGet<LeadRecord[]>(KV_KEY);
    return leads ?? [];
  } catch {
    return [];
  }
}

async function writeLeads(leads: LeadRecord[]): Promise<void> {
  await kvSet(KV_KEY, leads);
}

export async function storeLead(lead: Omit<LeadRecord, "id" | "createdAt">): Promise<LeadRecord> {
  const record: LeadRecord = {
    ...lead,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };

  try {
    const leads = await readLeads();
    leads.unshift(record);
    await writeLeads(leads);
  } catch {
    // Redis yazımı başarısız olsa bile devam et
  }

  return record;
}

export async function getAllLeads(): Promise<LeadRecord[]> {
  return readLeads();
}

export async function deleteLead(id: string): Promise<void> {
  const leads = await readLeads();
  await writeLeads(leads.filter((l) => l.id !== id));
}
