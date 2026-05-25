"use server";

import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db/client";
import { faqs, genericSections, newsEvents, productCategories, products } from "@/db/schema";
import { getDashboardSection } from "@/lib/dashboard-config";
import { requireAdmin, logout, login } from "@/lib/auth";
import { boolValue, intValue, safeUrl, textValue } from "@/lib/validators";

function buildValues(sectionKey: string, formData: FormData) {
  const section = getDashboardSection(sectionKey);
  if (!section) throw new Error("Unknown dashboard section.");

  const values: Record<string, string | number | boolean> = {
    updatedAt: new Date().toISOString()
  };

  for (const field of section.fields) {
    if (field.type === "checkbox") {
      values[field.name] = boolValue(formData.get(field.name));
    } else if (field.type === "number") {
      values[field.name] = intValue(formData.get(field.name));
    } else if (field.type === "url") {
      values[field.name] = safeUrl(textValue(formData.get(field.name)));
    } else {
      values[field.name] = textValue(formData.get(field.name));
    }
  }

  if (section.storage === "genericSections") {
    values.type = section.genericType || "";
  }

  return { section, values };
}

export async function loginAction(_: { error?: string }, formData: FormData) {
  const email = textValue(formData.get("email"));
  const password = textValue(formData.get("password"));
  const ok = await login(email, password);

  if (!ok) {
    return { error: "Invalid email or password." };
  }

  redirect("/dashboard");
}

export async function logoutAction() {
  await logout();
  redirect("/login");
}

export async function saveContentAction(sectionKey: string, id: number | null, formData: FormData) {
  await requireAdmin();
  const { section, values } = buildValues(sectionKey, formData);

  if (section.storage === "products") {
    if (id) {
      await db.update(products).set(values).where(eq(products.id, id));
    } else {
      await db.insert(products).values(values as typeof products.$inferInsert);
    }
  }

  if (section.storage === "productCategories") {
    if (id) {
      await db.update(productCategories).set(values).where(eq(productCategories.id, id));
    } else {
      await db.insert(productCategories).values(values as typeof productCategories.$inferInsert);
    }
  }

  if (section.storage === "newsEvents") {
    if (id) {
      await db.update(newsEvents).set(values).where(eq(newsEvents.id, id));
    } else {
      await db.insert(newsEvents).values(values as typeof newsEvents.$inferInsert);
    }
  }

  if (section.storage === "faqs") {
    if (id) {
      await db.update(faqs).set(values).where(eq(faqs.id, id));
    } else {
      await db.insert(faqs).values(values as typeof faqs.$inferInsert);
    }
  }

  if (section.storage === "genericSections") {
    const singletonId =
      id ||
      (section.singleton
        ? (
            await db.query.genericSections.findFirst({
              where: eq(genericSections.type, section.genericType || "")
            })
          )?.id
        : null);

    if (singletonId) {
      await db
        .update(genericSections)
        .set(values)
        .where(and(eq(genericSections.id, singletonId), eq(genericSections.type, section.genericType || "")));
    } else {
      await db.insert(genericSections).values(values as typeof genericSections.$inferInsert);
    }
  }

  revalidatePath(`/dashboard/${sectionKey}`);
  redirect(`/dashboard/${sectionKey}`);
}

export async function deleteContentAction(sectionKey: string, id: number) {
  await requireAdmin();
  const section = getDashboardSection(sectionKey);
  if (!section) throw new Error("Unknown dashboard section.");

  if (section.storage === "products") await db.delete(products).where(eq(products.id, id));
  if (section.storage === "productCategories") await db.delete(productCategories).where(eq(productCategories.id, id));
  if (section.storage === "newsEvents") await db.delete(newsEvents).where(eq(newsEvents.id, id));
  if (section.storage === "faqs") await db.delete(faqs).where(eq(faqs.id, id));
  if (section.storage === "genericSections") {
    await db
      .delete(genericSections)
      .where(and(eq(genericSections.id, id), eq(genericSections.type, section.genericType || "")));
  }

  revalidatePath(`/dashboard/${sectionKey}`);
}
