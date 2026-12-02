import { NextRequest, NextResponse } from "next/server";
import { ADMIN_SESSION_COOKIE, verifyAdminSessionToken } from "@/lib/auth";
import {
  getTrialBookings,
  getSupabaseAdmin,
  updateTrialStatus,
  deleteAllTrialBookings,
} from "@/lib/db";
import { StoredTrialRequest } from "@/lib/validation";

async function requireAdmin(request: NextRequest): Promise<NextResponse | null> {
  const sessionToken = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  const isValid = await verifyAdminSessionToken(sessionToken);
  if (!isValid) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return null;
}

// GET /api/admin/leads - protected lead retrieval
export async function GET(request: NextRequest) {
  const unauthorized = await requireAdmin(request);
  if (unauthorized) return unauthorized;

  try {
    const leads = await getTrialBookings();
    return NextResponse.json({ leads });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to fetch leads";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

// PATCH /api/admin/leads - update lead status
export async function PATCH(request: NextRequest) {
  const unauthorized = await requireAdmin(request);
  if (unauthorized) return unauthorized;

  try {
    const body = await request.json();
    const { id, status } = body;

    const validStatuses: StoredTrialRequest["status"][] = [
      "new",
      "contacted",
      "trial_dispatched",
      "active_pilot",
      "converted",
      "closed",
    ];

    if (!id || !validStatuses.includes(status)) {
      return NextResponse.json({ error: "Invalid lead ID or status" }, { status: 400 });
    }

    const updated = await updateTrialStatus(String(id), status);
    if (!updated) {
      return NextResponse.json({ error: "Lead not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, id, status });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to update lead status";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

// DELETE /api/admin/leads - delete a single lead (by query ?id= or JSON { id }) or clear all (?all=true)
export async function DELETE(request: NextRequest) {
  const unauthorized = await requireAdmin(request);
  if (unauthorized) return unauthorized;

  try {
    const { searchParams } = new URL(request.url);
    const clearAll = searchParams.get("all") === "true";

    if (clearAll) {
      const deletedCount = await deleteAllTrialBookings();
      return NextResponse.json({ success: true, clearedAll: true, deletedCount });
    }

    let id = searchParams.get("id")?.trim() || "";
    if (!id) {
      try {
        const body = (await request.json()) as { id?: unknown };
        if (typeof body?.id === "string") {
          id = body.id.trim();
        }
      } catch {
        // No JSON body provided; query param check below handles missing ID
      }
    }

    if (!id) {
      return NextResponse.json({ error: "Missing lead ID" }, { status: 400 });
    }

    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("trial_requests")
      .delete()
      .eq("id", id)
      .select("id");

    if (error) {
      return NextResponse.json(
        { error: `Supabase delete failed: ${error.message}` },
        { status: 500 }
      );
    }

    if (!data || data.length === 0) {
      return NextResponse.json({ error: "Lead not found in database" }, { status: 404 });
    }

    return NextResponse.json({ success: true, id });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to delete lead";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
