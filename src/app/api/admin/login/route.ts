import { NextResponse } from "next/server";

const ADMIN_EMAIL = process.env.NEXT_PUBLIC_ADMIN_EMAIL || "admin@thermoscan.com";
const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "thermoscan-admin-2026";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password } = body;

    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      // Set session cookie: "authenticated" value, 24h max-age
      const sessionCookie = "authenticated";
      const maxAge = 60 * 60 * 24; // 24 hours

      const response = NextResponse.json({
        success: true,
        sessionCookie,
      });

      response.cookies.set({
        name: "__thermoscan_admin_session",
        value: sessionCookie,
        httpOnly: true,
        path: "/",
        maxAge,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
      });

      return response;
    } else {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }
  } catch (error) {
    console.error("[admin/login]", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}