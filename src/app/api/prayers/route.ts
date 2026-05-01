import { getDb } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { NextRequest, NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";

export async function GET(request: NextRequest) {
  const db = getDb();
  const { searchParams } = new URL(request.url);
  const categorySlug = searchParams.get("category");
  const search = searchParams.get("q");

  let query = `
    SELECT p.*, c.name as category_name, c.slug as category_slug 
    FROM prayers p 
    JOIN categories c ON p.category_id = c.id
  `;
  const conditions: string[] = [];
  const queryParams: string[] = [];

  if (categorySlug) {
    conditions.push("c.slug = ?");
    queryParams.push(categorySlug);
  }

  if (search) {
    conditions.push("(p.title LIKE ? OR p.content LIKE ?)");
    queryParams.push(`%${search}%`, `%${search}%`);
  }

  if (conditions.length > 0) {
    query += " WHERE " + conditions.join(" AND ");
  }

  query += " ORDER BY p.order_index ASC, p.title ASC";

  const prayers = db.prepare(query).all(...queryParams);
  return NextResponse.json(prayers);
}

export async function POST(request: NextRequest) {
  const userId = await getSession();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { title, content, latin_text, category_id, order_index } = body;

  if (!title || !content || !category_id) {
    return NextResponse.json(
      { error: "Judul, isi doa, dan kategori wajib diisi" },
      { status: 400 }
    );
  }

  const db = getDb();
  const id = uuidv4();

  db.prepare(
    "INSERT INTO prayers (id, title, content, latin_text, category_id, order_index) VALUES (?, ?, ?, ?, ?, ?)"
  ).run(id, title, content, latin_text || "", category_id, order_index || 0);

  const prayer = db
    .prepare(
      `SELECT p.*, c.name as category_name, c.slug as category_slug 
       FROM prayers p JOIN categories c ON p.category_id = c.id 
       WHERE p.id = ?`
    )
    .get(id);
  return NextResponse.json(prayer, { status: 201 });
}
