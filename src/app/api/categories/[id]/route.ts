import { getDb } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const db = getDb();
  const category = db
    .prepare("SELECT * FROM categories WHERE id = ? OR slug = ?")
    .get(id, id);
  if (!category) {
    return NextResponse.json(
      { error: "Kategori tidak ditemukan" },
      { status: 404 }
    );
  }
  return NextResponse.json(category);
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
  const { name, slug, description, icon } = body;

  const db = getDb();
  db.prepare(
    "UPDATE categories SET name = ?, slug = ?, description = ?, icon = ?, updated_at = datetime('now') WHERE id = ?"
  ).run(name, slug, description || "", icon || "🙏", id);

  const category = db
    .prepare("SELECT * FROM categories WHERE id = ?")
    .get(id);
  return NextResponse.json(category);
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
  db.prepare("DELETE FROM categories WHERE id = ?").run(id);
  return NextResponse.json({ success: true });
}
