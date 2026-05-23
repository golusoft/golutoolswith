import { NextResponse } from "next/server";
import { z } from "zod";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const schema = z.object({
  name: z.enum(["CLS", "INP", "LCP", "FCP", "TTFB"]),
  value: z.number(),
  id: z.string(),
  url: z.string().url().optional(),
  rating: z.enum(["good", "needs-improvement", "poor"]).optional(),
});

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  try {
    const supabase = await createSupabaseServerClient();
    await supabase.from("web_vitals").insert({
      ...parsed.data,
      user_agent: req.headers.get("user-agent") ?? null,
    });
  } catch {
    // best-effort
  }
  return NextResponse.json({ ok: true });
}
