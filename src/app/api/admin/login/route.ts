import { NextResponse } from "next/server";
import { z } from "zod";
import {
  adminCookieOptions,
  checkAdminCredentials,
  createAdminSession,
} from "@/lib/auth/admin";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

// Lightweight in-memory rate limit per IP (best-effort, dev-only).
// Production: swap to Upstash / Supabase counter.
const attempts = new Map<string, { count: number; reset: number }>();
const WINDOW_MS = 5 * 60 * 1000;
const LIMIT = 8;

function rateLimit(ip: string) {
  const now = Date.now();
  const entry = attempts.get(ip);
  if (!entry || entry.reset < now) {
    attempts.set(ip, { count: 1, reset: now + WINDOW_MS });
    return true;
  }
  entry.count++;
  if (entry.count > LIMIT) return false;
  return true;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for") ?? "anon";
  if (!rateLimit(ip)) {
    return NextResponse.json(
      { message: "Too many attempts. Try again later." },
      { status: 429 },
    );
  }

  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Invalid payload" },
      { status: 400 },
    );
  }

  const { email, password } = parsed.data;
  if (!checkAdminCredentials(email, password)) {
    return NextResponse.json(
      { message: "Invalid credentials" },
      { status: 401 },
    );
  }

  const token = await createAdminSession(email);
  const opts = adminCookieOptions();
  const res = NextResponse.json({ ok: true });
  res.cookies.set(opts.name, token, {
    httpOnly: opts.httpOnly,
    secure: opts.secure,
    sameSite: opts.sameSite,
    path: opts.path,
    maxAge: opts.maxAge,
  });
  return res;
}
