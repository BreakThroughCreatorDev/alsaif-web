import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

/**
 * Minimal password login for the /admin photo manager.
 * The password is the ADMIN_PASSWORD environment variable. The session cookie
 * holds a signature derived from it, so changing the password logs everyone out.
 */
const COOKIE = "alsaif_admin";
const MAX_AGE = 60 * 60 * 24 * 30; // 30 days

export const adminConfigured = () => Boolean(process.env.ADMIN_PASSWORD);

function sessionValue(): string | null {
  const pw = process.env.ADMIN_PASSWORD;
  return pw ? createHmac("sha256", pw).update("alsaif-admin-session-v1").digest("hex") : null;
}

function safeEqual(a: string, b: string): boolean {
  const ha = createHmac("sha256", "cmp").update(a).digest();
  const hb = createHmac("sha256", "cmp").update(b).digest();
  return timingSafeEqual(ha, hb);
}

export async function isAdmin(): Promise<boolean> {
  const expected = sessionValue();
  const got = (await cookies()).get(COOKIE)?.value;
  return Boolean(expected && got && safeEqual(got, expected));
}

/** Checks the password and, if right, sets the session cookie. */
export async function logIn(password: string): Promise<boolean> {
  const pw = process.env.ADMIN_PASSWORD;
  const value = sessionValue();
  if (!pw || !value || !safeEqual(password, pw)) return false;
  (await cookies()).set(COOKIE, value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
  });
  return true;
}

export async function logOut() {
  (await cookies()).delete(COOKIE);
}
