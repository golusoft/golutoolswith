import { cookies } from "next/headers";

const COOKIE_NAME = "gtw_admin";
const COOKIE_MAX_AGE = 60 * 60 * 8; // 8 hours

/**
 * Lightweight HMAC-style admin session, signed with ADMIN_SESSION_SECRET.
 * Encodes timestamp + email + signature. No external deps.
 */

async function hmacSha256(secret: string, data: string) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(data));
  return Buffer.from(sig).toString("base64url");
}

function b64encode(s: string) {
  return Buffer.from(s, "utf8").toString("base64url");
}
function b64decode(s: string) {
  try {
    return Buffer.from(s, "base64url").toString("utf8");
  } catch {
    return null;
  }
}

export async function createAdminSession(email: string) {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret) throw new Error("ADMIN_SESSION_SECRET is not set");
  const payload = JSON.stringify({ email, iat: Date.now() });
  const sig = await hmacSha256(secret, payload);
  return `${b64encode(payload)}.${sig}`;
}

export async function verifyAdminSession(token: string | undefined | null) {
  if (!token) return null;
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret) return null;
  const [encoded, sig] = token.split(".");
  if (!encoded || !sig) return null;
  const payload = b64decode(encoded);
  if (!payload) return null;
  const expected = await hmacSha256(secret, payload);
  if (expected !== sig) return null;
  try {
    const parsed = JSON.parse(payload) as { email: string; iat: number };
    if (Date.now() - parsed.iat > COOKIE_MAX_AGE * 1000) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function adminCookieOptions() {
  return {
    name: COOKIE_NAME,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: COOKIE_MAX_AGE,
  };
}

export const ADMIN_COOKIE = COOKIE_NAME;

export async function getAdminSession() {
  const c = await cookies();
  const token = c.get(COOKIE_NAME)?.value;
  return verifyAdminSession(token);
}

export function checkAdminCredentials(email: string, password: string) {
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminEmail || !adminPassword) return false;
  return (
    email.trim().toLowerCase() === adminEmail.toLowerCase() &&
    password === adminPassword
  );
}
