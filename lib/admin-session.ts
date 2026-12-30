/** Server only. Sign-in for /admin: one password from ADMIN_PASSWORD, and a signed cookie that lasts 8 hours. */
import { createHash, createHmac, timingSafeEqual } from "node:crypto";

export const ADMIN_COOKIE = "admin_session";
const HOURS = 8;

export const adminCookieOptions = {
  httpOnly: true,
  sameSite: "strict" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: HOURS * 60 * 60,
};

/** Unset or short means the admin area is off: no password matches and no cookie is valid. */
function password() {
  const value = process.env.ADMIN_PASSWORD ?? "";
  return value.length >= 12 ? value : null;
}

export const adminEnabled = () => password() !== null;

/** Digests are compared, so the time taken says nothing about the length of the password either. */
export function checkPassword(attempt: string) {
  const real = password();
  if (!real) return false;
  const digest = (v: string) => createHash("sha256").update(v).digest();
  return timingSafeEqual(digest(attempt), digest(real));
}

// keyed by the password, so changing it signs everyone out
const sign = (key: string, expires: string) => createHmac("sha256", key).update(`admin-session:${expires}`).digest("hex");

export function createSession() {
  const key = password();
  if (!key) return null;
  const expires = String(Date.now() + HOURS * 60 * 60_000);
  return `${expires}.${sign(key, expires)}`;
}

export function validSession(cookie: string | undefined) {
  const key = password();
  const parts = /^(\d{1,15})\.([0-9a-f]{64})$/.exec(cookie ?? "");
  if (!key || !parts) return false;
  const [, expires, mac] = parts;
  const given = Buffer.from(mac);
  const expected = Buffer.from(sign(key, expires));
  return given.length === expected.length && timingSafeEqual(given, expected) && Number(expires) > Date.now();
}
