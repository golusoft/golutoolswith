import { NextResponse } from "next/server";
import { z } from "zod";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const schema = z.object({
  name: z.string().min(1).max(120),
  email: z.string().email(),
  topic: z.string().min(1).max(120),
  message: z.string().min(1).max(5000),
});

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: "Invalid form" }, { status: 400 });
  }
  try {
    const supabase = await createSupabaseServerClient();
    await supabase.from("contact_messages").insert({
      ...parsed.data,
      ip: req.headers.get("x-forwarded-for") ?? null,
      user_agent: req.headers.get("user-agent") ?? null,
    });
  } catch {
    // Best-effort. The form succeeds either way so the user isn't blocked
    // before the database table exists.
  }
  return NextResponse.json({ ok: true });
}
