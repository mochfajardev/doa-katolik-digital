import { getDb } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { NextRequest, NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";

export async function GET() {
  const db = getDb();
  const categories = db
    .prepare(
      `SELECT c.*, COUNT(p.id) as prayer_count 
       FROM categories c 
       LEFT JOIN prayers p ON p.category_id = c.id 
       GROUP BY c.id 
       ORDER BY c.name`
    )
    .all();
  return NextResponse.json(categories);
}

export async function POST(request: NextRequest) {
  const userId = await getSession();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { name, slug, description, icon } = body;

  if (!name || !slug) {
    return NextResponse.json(
      { error: "Nama dan slug wajib diisi" },
      { status: 400 }
    );
  }

  const db = getDb();
  const id = uuidv4();

  try {
    db.prepare(
      "INSERT INTO categories (id, name, slug, description, icon) VALUES (?, ?, ?, ?, ?)"
    ).run(id, name, slug, description || "", icon || "🙏");

    const category = db
      .prepare("SELECT * FROM categories WHERE id = ?")
      .get(id);
    return NextResponse.json(category, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Slug sudah digunakan" },
      { status: 409 }
    );
  }
}
