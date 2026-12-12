import crypto from "crypto";
import { NextResponse } from "next/server";
import { hashPassword, readDb, writeDb } from "@/lib/store";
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
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    const city = String(body.city || "Kota Anda").trim() || "Kota Anda";

    if (!name || name.length < 2) {
      return NextResponse.json(
        { error: "Nama lengkap minimal 2 karakter." },
        { status: 400 }
      );
    }
    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Format email tidak valid." },
        { status: 400 }
      );
    }
    if (password.length < 6) {
      return NextResponse.json(
        { error: "Password minimal 6 karakter." },
        { status: 400 }
      );
    }

    const db = readDb();
    if (db.users.some((u) => u.email.toLowerCase() === email)) {
      return NextResponse.json(
        { error: "Email sudah terdaftar. Silakan masuk (Sign In)." },
        { status: 409 }
      );
    }

    const newUser = {
      id: `user-${crypto.randomUUID()}`,
      name,
      email,
      passwordHash: hashPassword(password),
      role: "user" as const,
      city,
      createdAt: new Date().toISOString(),
    };

    db.users.push(newUser);
    writeDb(db);

    const token = await createSession(newUser.id);
    const res = NextResponse.json(
      { user: toSafeUser(newUser) },
      { status: 201 }
    );
    res.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: isSecureCookieEnabled(),
      path: "/",
      maxAge: SESSION_DURATION_SECONDS,
    });
    return res;
  } catch (err) {
    console.error("Register error:", err);
    return NextResponse.json(
      { error: "Gagal mendaftar akun." },
      { status: 500 }
    );
  }
}
