import fs from "fs";
import path from "path";
import { StoredTrialRequest } from "./validation";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "trials.json");

// Ensure local persistence folder and seed initial demo data if empty
export function ensureDb() {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(DB_FILE)) {
      const seedData: StoredTrialRequest[] = [
        {
          id: "seed-lead-001",
          createdAt: new Date(Date.now() - 3600 * 1000 * 4).toISOString(),
          venueName: "Toit Brewpub",
          contactName: "Vikram Shenoy",
          role: "General Manager",
          phone: "9880123456",
          email: "vikram@toit.in",
          area: "Indiranagar",
          tablesCount: 45,
          ambientColor: "Golden Amber",
          notes: "Interested in custom logo branding for 2nd floor terrace bar.",
          status: "contacted",
          ipAddress: "127.0.0.1",
        },
        {
          id: "seed-lead-002",
          createdAt: new Date(Date.now() - 3600 * 1000 * 24).toISOString(),
          venueName: "Araku Specialty Coffee",
          contactName: "Ananya Roy",
          role: "Owner",
          phone: "9845987654",
          email: "ananya@arakucoffee.com",
          area: "Indiranagar 12th Main",
          tablesCount: 22,
          ambientColor: "Warm Candlelight",
          notes: "Need 20 units trial for upcoming weekend brunch.",
          status: "trial_dispatched",
          ipAddress: "127.0.0.1",
        },
        {
          id: "seed-lead-003",
          createdAt: new Date(Date.now() - 3600 * 1000 * 48).toISOString(),
          venueName: "Windmills Craftworks",
          contactName: "Rohan Kamath",
          role: "Operations Manager",
          phone: "9900112233",
          email: "rohan@windmills.in",
          area: "Whitefield",
          tablesCount: 60,
          ambientColor: "Cozy Wood Amber",
          notes: "Quiet jazz ambiance—perfect fit for NoWave silent tilt.",
          status: "active_pilot",
          ipAddress: "127.0.0.1",
        },
      ];
      fs.writeFileSync(DB_FILE, JSON.stringify(seedData, null, 2), "utf8");
    }
  } catch (err) {
    console.error("Failed to initialize database folder:", err);
  }
}

// Check if Supabase keys exist
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

export async function insertTrialBooking(
  item: Omit<StoredTrialRequest, "id" | "createdAt" | "status">
): Promise<StoredTrialRequest> {
  const newRecord: StoredTrialRequest = {
    ...item,
    id: `nw-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    createdAt: new Date().toISOString(),
    status: "new",
  };

  if (SUPABASE_URL && SUPABASE_SERVICE_ROLE_KEY) {
    try {
      const response = await fetch(`${SUPABASE_URL}/rest/v1/trial_requests`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: SUPABASE_SERVICE_ROLE_KEY,
          Authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`,
          Prefer: "return=representation",
        },
        body: JSON.stringify({
          venue_name: newRecord.venueName,
          contact_name: newRecord.contactName,
          role: newRecord.role,
          phone: newRecord.phone,
          email: newRecord.email,
          area: newRecord.area,
          tables_count: newRecord.tablesCount,
          ambient_color: newRecord.ambientColor,
          notes: newRecord.notes,
          status: newRecord.status,
          ip_address: newRecord.ipAddress,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        if (data && data[0]) {
          return {
            ...newRecord,
            id: data[0].id,
            createdAt: data[0].created_at,
          };
        }
      }
    } catch (err) {
      console.warn("Supabase insert failed, falling back to local storage:", err);
    }
  }

  // Local JSON DB Fallback
  ensureDb();
  try {
    const fileContent = fs.readFileSync(DB_FILE, "utf8");
    const list: StoredTrialRequest[] = JSON.parse(fileContent);
    list.unshift(newRecord);
    fs.writeFileSync(DB_FILE, JSON.stringify(list, null, 2), "utf8");
    return newRecord;
  } catch (err) {
    console.error("Local DB write error:", err);
    return newRecord;
  }
}

export async function getTrialBookings(): Promise<StoredTrialRequest[]> {
  if (SUPABASE_URL && SUPABASE_SERVICE_ROLE_KEY) {
    try {
      const response = await fetch(`${SUPABASE_URL}/rest/v1/trial_requests?select=*&order=created_at.desc`, {
        method: "GET",
        headers: {
          apikey: SUPABASE_SERVICE_ROLE_KEY,
          Authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`,
        },
        cache: "no-store",
      });

      if (response.ok) {
        const data = await response.json();
        if (Array.isArray(data)) {
          return data.map((d: Record<string, unknown>) => ({
            id: String(d.id),
            createdAt: String(d.created_at),
            venueName: String(d.venue_name || ""),
            contactName: String(d.contact_name || ""),
            role: String(d.role || "Owner"),
            phone: String(d.phone || ""),
            email: d.email ? String(d.email) : undefined,
            area: String(d.area || ""),
            tablesCount: Number(d.tables_count || 10),
            ambientColor: String(d.ambient_color || "Warm Candlelight"),
            notes: d.notes ? String(d.notes) : undefined,
            status: (d.status as StoredTrialRequest["status"]) || "new",
            ipAddress: d.ip_address ? String(d.ip_address) : undefined,
          }));
        }
      }
    } catch (err) {
      console.warn("Supabase fetch failed, falling back to local storage:", err);
    }
  }

  // Local JSON DB Fallback
  ensureDb();
  try {
    if (!fs.existsSync(DB_FILE)) return [];
    const fileContent = fs.readFileSync(DB_FILE, "utf8");
    const parsed = JSON.parse(fileContent);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.error("Local DB read error:", err);
    return [];
  }
}

export async function updateTrialStatus(id: string, status: StoredTrialRequest["status"]): Promise<boolean> {
  if (SUPABASE_URL && SUPABASE_SERVICE_ROLE_KEY) {
    try {
      const response = await fetch(`${SUPABASE_URL}/rest/v1/trial_requests?id=eq.${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          apikey: SUPABASE_SERVICE_ROLE_KEY,
          Authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`,
        },
        body: JSON.stringify({ status }),
      });
      if (response.ok) return true;
    } catch (err) {
      console.warn("Supabase update failed, falling back to local:", err);
    }
  }

  ensureDb();
  try {
    const fileContent = fs.readFileSync(DB_FILE, "utf8");
    const list: StoredTrialRequest[] = JSON.parse(fileContent);
    const index = list.findIndex((x) => x.id === id);
    if (index !== -1) {
      list[index].status = status;
      fs.writeFileSync(DB_FILE, JSON.stringify(list, null, 2), "utf8");
      return true;
    }
  } catch (err) {
    console.error("Local DB update error:", err);
  }
  return false;
}

export async function deleteTrialBooking(id: string): Promise<boolean> {
  if (SUPABASE_URL && SUPABASE_SERVICE_ROLE_KEY) {
    try {
      const response = await fetch(`${SUPABASE_URL}/rest/v1/trial_requests?id=eq.${id}`, {
        method: "DELETE",
        headers: {
          apikey: SUPABASE_SERVICE_ROLE_KEY,
          Authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`,
        },
      });
      if (response.ok) return true;
    } catch (err) {
      console.warn("Supabase delete failed, falling back to local:", err);
    }
  }

  ensureDb();
  try {
    const fileContent = fs.readFileSync(DB_FILE, "utf8");
    const list: StoredTrialRequest[] = JSON.parse(fileContent);
    const filtered = list.filter((x) => x.id !== id);
    if (filtered.length !== list.length) {
      fs.writeFileSync(DB_FILE, JSON.stringify(filtered, null, 2), "utf8");
      return true;
    }
  } catch (err) {
    console.error("Local DB delete error:", err);
  }
  return false;
}
