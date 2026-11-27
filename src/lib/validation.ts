import { z } from "zod";

// Clean string sanitizer to strip script/html tags and avoid XSS
export function sanitizeString(val: string): string {
  return val
    .replace(/<[^>]*>?/gm, "") // remove HTML tags
    .replace(/[&<>"'/]/g, (char) => {
      switch (char) {
        case "&": return "&amp;";
        case "<": return "&lt;";
        case ">": return "&gt;";
        case '"': return "&quot;";
        case "'": return "&#x27;";
        case "/": return "&#x2F;";
        default: return char;
      }
    })
    .trim();
}

export const TrialBookingSchema = z.object({
  venueName: z
    .string()
    .min(2, "Venue name must be at least 2 characters")
    .max(100, "Venue name too long")
    .transform(sanitizeString),
  contactName: z
    .string()
    .min(2, "Contact name must be at least 2 characters")
    .max(100, "Contact name too long")
    .transform(sanitizeString),
  role: z
    .enum(["Owner", "General Manager", "Operations Manager", "Head of Hospitality", "Other"]),
  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Must be a valid 10-digit Indian mobile number (e.g. 9876543210)"),
  email: z
    .string()
    .email("Invalid email address")
    .optional()
    .or(z.literal("")),
  area: z
    .string()
    .min(2, "Please specify your Bengaluru area")
    .max(100)
    .transform(sanitizeString),
  tablesCount: z
    .coerce
    .number()
    .int()
    .min(3, "Minimum 3 tables required for venue pilot")
    .max(500, "For 500+ tables, please contact our enterprise team directly"),
  ambientColor: z
    .string()
    .default("Warm Candlelight")
    .transform(sanitizeString),
  notes: z
    .string()
    .max(500)
    .optional()
    .transform((val) => (val ? sanitizeString(val) : "")),
  // Honeypot field (must be strictly empty to thwart bots)
  companyUrl: z
    .string()
    .max(0, "Bot submission detected")
    .optional(),
  // Submission timing check in milliseconds (prevent sub-second bot submissions)
  formFillDuration: z
    .number()
    .min(1800, "Submission was too fast. Please take your time.")
    .optional(),
}).strict(); // Reject any rogue unknown payload keys!

export type TrialBookingInput = z.infer<typeof TrialBookingSchema>;

export interface StoredTrialRequest {
  id: string;
  createdAt: string;
  venueName: string;
  contactName: string;
  role: string;
  phone: string;
  email?: string;
  area: string;
  tablesCount: number;
  ambientColor: string;
  notes?: string;
  status: "new" | "contacted" | "trial_dispatched" | "active_pilot" | "converted" | "closed";
  ipAddress?: string;
}
