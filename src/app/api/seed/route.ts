import { seedDatabase } from "@/lib/seed";
import { NextResponse } from "next/server";

export async function POST() {
  const result = await seedDatabase();
  return NextResponse.json(result);
}
