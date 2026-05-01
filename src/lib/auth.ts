import { cookies } from "next/headers";
import { getDb } from "./db";
import bcrypt from "bcryptjs";
import { v4 as uuidv4 } from "uuid";

const SESSION_COOKIE = "admin_session";
const sessions = new Map<string, { userId: string; expiresAt: number }>();

export async function login(
  username: string,
  password: string
): Promise<string | null> {
  const db = getDb();
  const user = db
    .prepare("SELECT * FROM admin_users WHERE username = ?")
    .get(username) as { id: string; password_hash: string } | undefined;

  if (!user) return null;

  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) return null;

  const sessionId = uuidv4();
  const expiresAt = Date.now() + 24 * 60 * 60 * 1000;
  sessions.set(sessionId, { userId: user.id, expiresAt });

  return sessionId;
}

export async function getSession(): Promise<string | null> {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get(SESSION_COOKIE)?.value;
  if (!sessionId) return null;

  const session = sessions.get(sessionId);
  if (!session) return null;

  if (Date.now() > session.expiresAt) {
    sessions.delete(sessionId);
    return null;
  }

  return session.userId;
}

export function logout(sessionId: string) {
  sessions.delete(sessionId);
}
