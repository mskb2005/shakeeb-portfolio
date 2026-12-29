import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";

export async function GET() {
  const supabase = getSupabaseAdmin();
  if (!supabase) return NextResponse.json({ votes: {} });

  const { data, error } = await supabase
    .from("project_votes")
    .select("slug, likes");

  if (error || !data) return NextResponse.json({ votes: {} });

  const votes: Record<string, number> = {};
  for (const row of data) votes[String(row.slug)] = Number(row.likes ?? 0);

  return NextResponse.json({ votes });
}

export async function POST(req: Request) {
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ error: "Database is not configured." }, { status: 503 });
  }

  try {
    const body = (await req.json()) as { slug?: unknown };
    const slug = String(body.slug ?? "")
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-_]/g, "");

    if (!slug) return NextResponse.json({ error: "Invalid project slug." }, { status: 400 });

    const { data: existing } = await supabase
      .from("project_votes")
      .select("likes")
      .eq("slug", slug)
      .maybeSingle();

    const nextLikes = Number(existing?.likes ?? 0) + 1;
    const { error } = await supabase.from("project_votes").upsert({
      slug,
      likes: nextLikes,
      updated_at: new Date().toISOString(),
    });

    if (error) return NextResponse.json({ error: "Could not save like." }, { status: 500 });
    return NextResponse.json({ slug, likes: nextLikes });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}