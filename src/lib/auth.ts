import "server-only";

import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { EncryptJWT, jwtDecrypt } from "jose";
import { createHash } from "node:crypto";
import { db } from "@/db/client";
import { adminUsers } from "@/db/schema";

const cookieName = "wtc_cms_session";

function authKey() {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("AUTH_SECRET must be at least 32 characters.");
  }

  return createHash("sha256").update(secret).digest();
}

async function ensureAdminUser() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  const passwordHash = process.env.ADMIN_PASSWORD_HASH;

  if (!email || (!password && !passwordHash)) {
    throw new Error("Set ADMIN_EMAIL and ADMIN_PASSWORD or ADMIN_PASSWORD_HASH.");
  }

  const hash = passwordHash || (await bcrypt.hash(password || "", 12));
  const existing = await db.query.adminUsers.findFirst({
    where: eq(adminUsers.email, email)
  });

  if (!existing) {
    const [created] = await db.insert(adminUsers).values({ email, passwordHash: hash }).returning();
    return created;
  }

  if (passwordHash && existing.passwordHash !== passwordHash) {
    const [updated] = await db
      .update(adminUsers)
      .set({ passwordHash, updatedAt: new Date().toISOString() })
      .where(eq(adminUsers.id, existing.id))
      .returning();
    return updated || existing;
  }

  return existing;
}

export async function login(email: string, password: string) {
  const admin = await ensureAdminUser();
  if (email !== admin.email) return false;

  const valid = await bcrypt.compare(password, admin.passwordHash);
  if (!valid) return false;

  const token = await new EncryptJWT({ sub: String(admin.id), email: admin.email })
    .setProtectedHeader({ alg: "dir", enc: "A256GCM" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .encrypt(authKey());

  const cookieStore = await cookies();
  cookieStore.set(cookieName, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7
  });

  return true;
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete(cookieName);
}

export async function currentAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get(cookieName)?.value;
  if (!token) return null;

  try {
    const result = await jwtDecrypt(token, authKey());
    return {
      id: Number(result.payload.sub),
      email: String(result.payload.email || "")
    };
  } catch {
    return null;
  }
}

export async function requireAdmin() {
  const admin = await currentAdmin();
  if (!admin) redirect("/login");
  return admin;
}
