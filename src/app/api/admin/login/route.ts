import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { createAdminSessionToken, getAdminCookieOptions } from "@/lib/auth";
import { checkRateLimit } from "@/lib/ratelimit";

function timingSafeEqualString(a: string, b: string): boolean {
  const hashA = crypto.createHash("sha256").update(a, "utf8").digest();
  const hashB = crypto.createHash("sha256").update(b, "utf8").digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

export async function POST(request: NextRequest) {
  try {
    const forwarded = request.headers.get("x-forwarded-for");
    const ip = forwarded ? forwarded.split(",")[0].trim() : "127.0.0.1";

    const { allowed, resetInSec } = checkRateLimit(`admin-login:${ip}`, 10, 15 * 60 * 1000);
    if (!allowed) {
      return NextResponse.json(
        { error: "Too many login attempts. Please try again later." },
        {
          status: 429,
          headers: { "Retry-After": resetInSec.toString() },
        }
      );
    }

    const adminPassword = process.env.ADMIN_PASSWORD;
    const authSecret = process.env.AUTH_SECRET;
    if (!adminPassword || !authSecret) {
      return NextResponse.json(
        { error: "Server authentication is not configured." },
        { status: 500 }
      );
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
    }

    const { username, password } = (body || {}) as {
      username?: unknown;
      password?: unknown;
    };

    if (typeof password !== "string" || password.length === 0) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const passwordMatches = timingSafeEqualString(password, adminPassword);

    // If ADMIN_USERNAME is configured, require constant-time match as well
    const configuredUsername = process.env.ADMIN_USERNAME?.toLowerCase().trim();
    const submittedUsername =
      typeof username === "string" ? username.toLowerCase().trim() : "";
    const usernameMatches = configuredUsername
      ? timingSafeEqualString(submittedUsername, configuredUsername)
      : true;

    if (!passwordMatches || !usernameMatches) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const token = await createAdminSessionToken();
    const response = NextResponse.json({ success: true });
    response.cookies.set({
      ...getAdminCookieOptions(),
      value: token,
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: "Internal authentication error" },
      { status: 500 }
    );
  }
}
