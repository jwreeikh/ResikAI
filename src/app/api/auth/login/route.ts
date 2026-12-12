import { NextResponse } from "next/server";
import { readDb, verifyPassword } from "@/lib/store";
import {
  createSession,
  isSecureCookieEnabled,
  SESSION_COOKIE_NAME,
  SESSION_DURATION_SECONDS,
  toSafeUser,
} from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email dan password wajib diisi." },
        { status: 400 }
      );
    }

    const db = readDb();
    const user = db.users.find((u) => u.email.toLowerCase() === email);

    if (!user || !verifyPassword(password, user.passwordHash)) {
      return NextResponse.json(
        { error: "Email atau password salah." },
        { status: 401 }
      );
    }

    const token = await createSession(user.id);
    const res = NextResponse.json({ user: toSafeUser(user) });
    res.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: isSecureCookieEnabled(),
      path: "/",
      maxAge: SESSION_DURATION_SECONDS,
    });
    return res;
  } catch (err) {
    console.error("Login error:", err);
    return NextResponse.json(
      { error: "Gagal memproses login. Silakan coba lagi." },
      { status: 500 }
    );
  }
}
