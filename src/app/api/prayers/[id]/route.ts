import { getDb } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const db = getDb();
  const prayer = db
    .prepare(
      `SELECT p.*, c.name as category_name, c.slug as category_slug 
       FROM prayers p JOIN categories c ON p.category_id = c.id 
       WHERE p.id = ?`
    )
    .get(id);
  if (!prayer) {
    return NextResponse.json(
      { error: "Doa tidak ditemukan" },
      { status: 404 }
    );
  }
  return NextResponse.json(prayer);
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const userId = await getSession();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const body = await request.json();
  const { title, content, latin_text, category_id, order_index } = body;

  const db = getDb();
  db.prepare(
    "UPDATE prayers SET title = ?, content = ?, latin_text = ?, category_id = ?, order_index = ?, updated_at = datetime('now') WHERE id = ?"
  ).run(title, content, latin_text || "", category_id, order_index || 0, id);

  const prayer = db
    .prepare(
      `SELECT p.*, c.name as category_name, c.slug as category_slug 
       FROM prayers p JOIN categories c ON p.category_id = c.id 
       WHERE p.id = ?`
    )
    .get(id);
  return NextResponse.json(prayer);
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const userId = await getSession();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const db = getDb();
  db.prepare("DELETE FROM prayers WHERE id = ?").run(id);
  return NextResponse.json({ success: true });
}
