import { logout } from "@/lib/auth";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST() {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get("admin_session")?.value;
  if (sessionId) {
    logout(sessionId);
  }
  cookieStore.delete("admin_session");
  return NextResponse.json({ success: true });
}
