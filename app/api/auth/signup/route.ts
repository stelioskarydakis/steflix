import { NextRequest, NextResponse } from "next/server";
import { COOKIE_NAME } from "@/lib/auth";

const COOKIE_MAX_AGE_DAYS = 7;
const COOKIE_MAX_AGE_SEC = COOKIE_MAX_AGE_DAYS * 24 * 60 * 60;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, password } = body as {
      name?: string;
      email?: string;
      password?: string;
    };

    if (!name || !email || !password) {
      return NextResponse.json(
        { error: "Name, email and password are required" },
        { status: 400 }
      );
    }

    const token = `mock_jwt_${Date.now()}_${Math.random().toString(36).slice(2)}`;
    const user = {
      id: `user_${Date.now()}`,
      name: String(name).trim(),
      email: String(email).trim().toLowerCase(),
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
      { status: 400 }
    );
  }
}
