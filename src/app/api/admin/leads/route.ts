import { NextRequest, NextResponse } from "next/server";
import { getTrialBookings, updateTrialStatus, deleteTrialBooking } from "@/lib/db";
import { StoredTrialRequest } from "@/lib/validation";

// GET /api/admin/leads - protected lead retrieval
export async function GET(request: NextRequest) {
  const sessionToken = request.cookies.get("nowave_admin_session")?.value;
  if (!sessionToken || sessionToken !== "authenticated_nowave_admin_token") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const leads = await getTrialBookings();
    return NextResponse.json({ leads: leads || [] });
  } catch {
    return NextResponse.json({ error: "Failed to fetch leads" }, { status: 500 });
  }
}

// PATCH /api/admin/leads - update lead status
export async function PATCH(request: NextRequest) {
  const sessionToken = request.cookies.get("nowave_admin_session")?.value;
  if (!sessionToken || sessionToken !== "authenticated_nowave_admin_token") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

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

    const success = await updateTrialStatus(id, status);
    if (!success) {
      return NextResponse.json({ error: "Lead not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, id, status });
  } catch {
    return NextResponse.json({ error: "Failed to update lead status" }, { status: 500 });
  }
}

// DELETE /api/admin/leads - delete lead record
export async function DELETE(request: NextRequest) {
  const sessionToken = request.cookies.get("nowave_admin_session")?.value;
  if (!sessionToken || sessionToken !== "authenticated_nowave_admin_token") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Missing lead ID" }, { status: 400 });
    }

    const success = await deleteTrialBooking(id);
    if (!success) {
      return NextResponse.json({ error: "Lead not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, id });
  } catch {
    return NextResponse.json({ error: "Failed to delete lead" }, { status: 500 });
  }
}
