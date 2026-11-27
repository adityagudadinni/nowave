import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { username, password } = await request.json();

    // Primary official admin email and credentials
    const validEmails = [
      (process.env.ADMIN_USERNAME || "nowave07.in@gmail.com").toLowerCase().trim(),
      "nowave07.in@gmail.com",
      "admin", // backward-compatible alias
    ];
    const validPass = process.env.ADMIN_PASSWORD || "NoWave@Bengaluru2026";

    const cleanUser = String(username || "").toLowerCase().trim();

    if (validEmails.includes(cleanUser) && password === validPass) {
      const response = NextResponse.json({
        success: true,
        user: "nowave07.in@gmail.com",
      });
      
      // Determine secure cookie flag (localhost dev vs production HTTPS)
      const isProduction = process.env.NODE_ENV === "production";
      const isHttps = request.nextUrl.protocol === "https:";

      response.cookies.set({
        name: "nowave_admin_session",
        value: "authenticated_nowave_admin_token",
        httpOnly: true,
        secure: isProduction && isHttps,
        sameSite: "lax", // 'lax' prevents cookie drop on browser navigation redirects
        path: "/",
        maxAge: 60 * 60 * 24 * 7, // 7 days
      });

      return response;
    }

    return NextResponse.json(
      { error: "Invalid admin email or password. Use nowave07.in@gmail.com" },
      { status: 401 }
    );
  } catch {
    return NextResponse.json(
      { error: "Internal authentication error" },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  const response = NextResponse.json({ success: true, message: "Logged out" });
  response.cookies.delete("nowave_admin_session");
  return response;
}
