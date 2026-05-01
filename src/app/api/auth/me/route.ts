import { getSession } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function GET() {
  const userId = await getSession();
  if (!userId) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
  return NextResponse.json({ authenticated: true, userId });
}
