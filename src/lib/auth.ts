import crypto from "crypto";
import { cookies } from "next/headers";
import { readDb, writeDb } from "./store";
import type { SafeUser, User } from "@/types";

export const SESSION_COOKIE_NAME = "resikai_session";
export const SESSION_DURATION_SECONDS = 60 * 60 * 24 * 7; // 7 hari
const SESSION_DURATION_MS = SESSION_DURATION_SECONDS * 1000;

export function isSecureCookieEnabled(): boolean {
  return process.env.COOKIE_SECURE === "true";
}

export function toSafeUser(user: User): SafeUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    city: user.city,
    createdAt: user.createdAt,
  };
}

export async function createSession(userId: string): Promise<string> {
  const db = readDb();
  const token = crypto.randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + SESSION_DURATION_MS).toISOString();

  db.sessions.push({ token, userId, expiresAt });
  writeDb(db);

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: isSecureCookieEnabled(),
    path: "/",
    maxAge: SESSION_DURATION_SECONDS,
  });

  return token;
}

export async function destroySession(): Promise<void> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;

    if (token) {
      const db = readDb();
      db.sessions = db.sessions.filter((s) => s.token !== token);
      writeDb(db);
    }

    cookieStore.set(SESSION_COOKIE_NAME, "", {
      httpOnly: true,
      sameSite: "lax",
      secure: isSecureCookieEnabled(),
      path: "/",
      maxAge: 0,
    });
  } catch (err) {
    console.error("destroySession error:", err);
  }
}

export async function getCurrentUser(): Promise<SafeUser | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    if (!token) return null;

    const db = readDb();
    const session = db.sessions.find((s) => s.token === token);
    if (!session) return null;

    if (new Date(session.expiresAt).getTime() < Date.now()) {
      db.sessions = db.sessions.filter((s) => s.token !== token);
      writeDb(db);
      return null;
    }

    const user = db.users.find((u) => u.id === session.userId);
    if (!user) return null;
    return toSafeUser(user);
  } catch (err) {
    console.error("getCurrentUser error:", err);
    return null;
  }
}
