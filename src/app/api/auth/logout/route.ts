import { NextResponse } from "next/server";
import {
  destroySession,
  isSecureCookieEnabled,
  SESSION_COOKIE_NAME,
} from "@/lib/auth";

export async function POST() {
  try {
    await destroySession();
    const res = NextResponse.json({
      ok: true,
      message: "Berhasil keluar (Sign Out).",
    });
    res.cookies.set(SESSION_COOKIE_NAME, "", {
      httpOnly: true,
      sameSite: "lax",
      secure: isSecureCookieEnabled(),
      path: "/",
      maxAge: 0,
    });
    return res;
  } catch (err) {
    console.error("Logout error:", err);
    return NextResponse.json(
      { error: "Gagal keluar dari sesi." },
      { status: 500 }
    );
  }
}
