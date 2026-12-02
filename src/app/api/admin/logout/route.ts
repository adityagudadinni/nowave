import { NextRequest, NextResponse } from "next/server";
import { getAdminCookieOptions } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const loginUrl = new URL("/admin/login", request.url);
  const response = NextResponse.redirect(loginUrl, 303);

  response.cookies.set({
    ...getAdminCookieOptions(0),
    value: "",
  });

  return response;
}
