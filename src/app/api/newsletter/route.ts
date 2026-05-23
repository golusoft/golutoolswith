import { NextResponse } from "next/server";
import { z } from "zod";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const schema = z.object({ email: z.string().email() });

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: "Invalid email" }, { status: 400 });
  }

  try {
    const supabase = await createSupabaseServerClient();
    // Insert is best-effort; if the table or RLS isn't set, we still 200.
    await supabase.from("newsletter_subscribers").insert({
      email: parsed.data.email,
      source: "homepage",
    });
  } catch {
    // Don't leak details to the client.
  }

  return NextResponse.json({ ok: true });
}
