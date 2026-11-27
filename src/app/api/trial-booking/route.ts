import { NextRequest, NextResponse } from "next/server";
import { TrialBookingSchema } from "@/lib/validation";
import { checkRateLimit } from "@/lib/ratelimit";
import { insertTrialBooking } from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    // 1. IP extraction & Sliding Window Rate Limiting (5 requests per 15 min per IP)
    const forwarded = request.headers.get("x-forwarded-for");
    const ip = forwarded ? forwarded.split(",")[0].trim() : "127.0.0.1";

    const { allowed, remaining, resetInSec } = checkRateLimit(ip, 5, 15 * 60 * 1000);
    if (!allowed) {
      return NextResponse.json(
        {
          error: "Too many requests. Please wait before submitting another trial request.",
          resetInSec,
        },
        {
          status: 429,
          headers: {
            "Retry-After": resetInSec.toString(),
            "X-RateLimit-Limit": "5",
            "X-RateLimit-Remaining": "0",
          },
        }
      );
    }

    // 2. Parse & strictly validate JSON body
    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON format" },
        { status: 400 }
      );
    }

    // Strict Zod schema check (fails on extraneous keys or malicious payloads)
    const parseResult = TrialBookingSchema.safeParse(body);
    if (!parseResult.success) {
      const fieldErrors = parseResult.error.flatten().fieldErrors;
      return NextResponse.json(
        {
          error: "Validation failed. Please verify the form inputs.",
          details: fieldErrors,
        },
        { status: 422 }
      );
    }

    const data = parseResult.data;

    // 3. Honeypot check (bot prevention)
    if (data.companyUrl && data.companyUrl.length > 0) {
      // Silently return success to bot without storing to avoid triggering re-attacks
      return NextResponse.json({
        success: true,
        message: "Your pilot trial request has been submitted successfully.",
      });
    }

    // 4. Save to Database (Supabase with automatic local SQLite/JSON fallback)
    const saved = await insertTrialBooking({
      venueName: data.venueName,
      contactName: data.contactName,
      role: data.role,
      phone: data.phone,
      email: data.email || undefined,
      area: data.area,
      tablesCount: data.tablesCount,
      ambientColor: data.ambientColor,
      notes: data.notes || undefined,
      ipAddress: ip,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Pilot trial booking confirmed! A NoWave hospitality specialist will contact you within 2 hours.",
        bookingId: saved.id,
      },
      {
        status: 201,
        headers: {
          "X-RateLimit-Limit": "5",
          "X-RateLimit-Remaining": remaining.toString(),
        },
      }
    );
  } catch (error) {
    console.error("Booking API Error:", error);
    // Never expose stack trace to client
    return NextResponse.json(
      { error: "An unexpected error occurred. Please contact us directly at contact@nowave.in" },
      { status: 500 }
    );
  }
}
