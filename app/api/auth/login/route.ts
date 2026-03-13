import { COOKIE_NAME } from "@/lib/auth";
import { NextRequest, NextResponse } from "next/server";

const DEMO_EMAIL = "demo@steflix.com";
const DEMO_PASSWORD = "Password!!";
const COOKIE_MAX_AGE_DAYS = 7;
const COOKIE_MAX_AGE_SEC = COOKIE_MAX_AGE_DAYS * 24 * 60 * 60;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body as { email?: string; password?: string };

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 },
      );
    }

    if (email !== DEMO_EMAIL || password !== DEMO_PASSWORD) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 },
      );
    }

    const token = `mock_jwt_${Date.now()}_${Math.random().toString(36).slice(2)}`;
    const user = {
      id: "demo-user-id",
      name: "Demo User",
      email: DEMO_EMAIL,
      avatar: undefined as string | undefined,
    };

    const response = NextResponse.json({ token, user });
    response.cookies.set(COOKIE_NAME, token, {
      path: "/",
      maxAge: COOKIE_MAX_AGE_SEC,
      httpOnly: false,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 },
    );
  }
}
