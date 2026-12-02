import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { StoredTrialRequest } from "./validation";

/**
 * Creates a server-side Supabase admin client using SUPABASE_SERVICE_ROLE_KEY.
 * Never falls back to the anon key or hardcoded mock data.
 */
export function getSupabaseAdmin(): SupabaseClient {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error(
      "Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY."
    );
  }

  return createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

function mapTrialRow(d: Record<string, unknown>): StoredTrialRequest {
  return {
    id: String(d.id),
    createdAt: String(d.created_at),
    venueName: String(d.venue_name || ""),
    contactName: String(d.contact_name || ""),
    role: String(d.role || "Owner"),
    phone: String(d.phone || ""),
    email: d.email ? String(d.email) : undefined,
    area: String(d.area || ""),
    tablesCount: Number(d.tables_count ?? 10),
    ambientColor: String(d.ambient_color || "Warm Candlelight"),
    notes: d.notes ? String(d.notes) : undefined,
    status: (d.status as StoredTrialRequest["status"]) || "new",
    ipAddress: d.ip_address ? String(d.ip_address) : undefined,
  };
}

export async function insertTrialBooking(
  item: Omit<StoredTrialRequest, "id" | "createdAt" | "status">
): Promise<StoredTrialRequest> {
  const supabase = getSupabaseAdmin();

  const { data, error } = await supabase
    .from("trial_requests")
    .insert({
      venue_name: item.venueName,
      contact_name: item.contactName,
      role: item.role,
      phone: item.phone,
      email: item.email || null,
      area: item.area,
      tables_count: item.tablesCount,
      ambient_color: item.ambientColor,
      notes: item.notes || null,
      status: "new",
      ip_address: item.ipAddress || null,
    })
    .select("*")
    .single();

  if (error || !data) {
    throw new Error(error?.message || "Failed to insert trial request into Supabase");
  }

  return mapTrialRow(data as Record<string, unknown>);
}

export async function getTrialBookings(): Promise<StoredTrialRequest[]> {
  const supabase = getSupabaseAdmin();

  const { data, error } = await supabase
    .from("trial_requests")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(`Failed to fetch trial requests: ${error.message}`);
  }

  return Array.isArray(data)
    ? data.map((row) => mapTrialRow(row as Record<string, unknown>))
    : [];
}

export async function updateTrialStatus(
  id: string,
  status: StoredTrialRequest["status"]
): Promise<boolean> {
  const supabase = getSupabaseAdmin();

  const { data, error } = await supabase
    .from("trial_requests")
    .update({ status })
    .eq("id", id)
    .select("id");

  if (error) {
    throw new Error(`Failed to update lead status: ${error.message}`);
  }

  return Array.isArray(data) && data.length > 0;
}

export async function deleteTrialBooking(id: string): Promise<boolean> {
  const supabase = getSupabaseAdmin();

  const { data, error } = await supabase
    .from("trial_requests")
    .delete()
    .eq("id", id)
    .select("id");

  if (error) {
    throw new Error(`Failed to delete lead: ${error.message}`);
  }

  return Array.isArray(data) && data.length > 0;
}

export async function deleteAllTrialBookings(): Promise<number> {
  const supabase = getSupabaseAdmin();

  const { data, error } = await supabase
    .from("trial_requests")
    .delete()
    .not("id", "is", null)
    .select("id");

  if (error) {
    throw new Error(`Failed to clear leads: ${error.message}`);
  }

  return Array.isArray(data) ? data.length : 0;
}
