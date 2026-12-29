export const dynamic = "force-dynamic";
import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";

export async function GET() {
  const supabase = getSupabaseAdmin();
  if (!supabase) return NextResponse.json({ entries: [] });

  const { data, error } = await supabase
    .from("guestbook_entries")
    .select("id, name, role, message, created_at")
    .eq("approved", true)
    .order("created_at", { ascending: false })
    .limit(20);

  if (error || !data) return NextResponse.json({ entries: [] });
  return NextResponse.json({ entries: data });
}

export async function POST(req: Request) {
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ error: "Database is not configured." }, { status: 503 });
  }

  try {
    const body = (await req.json()) as { name?: unknown; role?: unknown; message?: unknown };
    const name = String(body.name ?? "").trim().slice(0, 60);
    const role = String(body.role ?? "").trim().slice(0, 60);
    const message = String(body.message ?? "").trim().slice(0, 280);

    if (!name || !message) {
      return NextResponse.json({ error: "Name and message are required." }, { status: 400 });
    }

    const { data, error } = await supabase
      .from("guestbook_entries")
      .insert({ name, role: role || null, message, approved: true })
      .select("id, name, role, message, created_at")
      .single();

    if (error || !data) return NextResponse.json({ error: error?.message || "Could not save note." }, { status: 500 });
    return NextResponse.json({ entry: data }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}