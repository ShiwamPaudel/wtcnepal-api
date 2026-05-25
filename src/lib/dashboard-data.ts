import "server-only";

import { and, asc, count, eq } from "drizzle-orm";
import { db } from "@/db/client";
import {
  careerApplications,
  contactSubmissions,
  emailCollections,
  faqs,
  genericSections,
  newsEvents,
  productCategories,
  products
} from "@/db/schema";
import { DashboardSection, dashboardSections } from "@/lib/dashboard-config";

export type DashboardRow = Record<string, unknown> & { id: number };

export async function getRows(section: DashboardSection): Promise<DashboardRow[]> {
  if (section.storage === "products") {
    return db.select().from(products).orderBy(asc(products.rank)) as Promise<DashboardRow[]>;
  }

  if (section.storage === "productCategories") {
    return db.select().from(productCategories).orderBy(asc(productCategories.rank)) as Promise<DashboardRow[]>;
  }

  if (section.storage === "newsEvents") {
    return db.select().from(newsEvents).orderBy(asc(newsEvents.rank)) as Promise<DashboardRow[]>;
  }

  if (section.storage === "faqs") {
    return db.select().from(faqs).orderBy(asc(faqs.rank)) as Promise<DashboardRow[]>;
  }

  return db
    .select()
    .from(genericSections)
    .where(eq(genericSections.type, section.genericType || ""))
    .orderBy(asc(genericSections.rank)) as Promise<DashboardRow[]>;
}

export async function getRow(section: DashboardSection, id: number) {
  if (section.storage === "products") {
    return db.query.products.findFirst({ where: eq(products.id, id) }) as Promise<DashboardRow | undefined>;
  }

  if (section.storage === "productCategories") {
    return db.query.productCategories.findFirst({ where: eq(productCategories.id, id) }) as Promise<DashboardRow | undefined>;
  }

  if (section.storage === "newsEvents") {
    return db.query.newsEvents.findFirst({ where: eq(newsEvents.id, id) }) as Promise<DashboardRow | undefined>;
  }

  if (section.storage === "faqs") {
    return db.query.faqs.findFirst({ where: eq(faqs.id, id) }) as Promise<DashboardRow | undefined>;
  }

  return db.query.genericSections.findFirst({
    where: and(eq(genericSections.id, id), eq(genericSections.type, section.genericType || ""))
  }) as Promise<DashboardRow | undefined>;
}

export async function getSingletonRow(section: DashboardSection) {
  const rows = await getRows(section);
  return rows[0];
}

export async function overviewCounts() {
  const contentCounts = await Promise.all(
    dashboardSections.map(async (section) => {
      const rows = await getRows(section);
      return { key: section.key, title: section.title, count: rows.length };
    })
  );

  const [contacts] = await db.select({ total: count() }).from(contactSubmissions);
  const [leads] = await db.select({ total: count() }).from(emailCollections);
  const [careers] = await db.select({ total: count() }).from(careerApplications);

  return {
    contentCounts,
    submissions: [
      { title: "Contact Submissions", count: contacts?.total || 0 },
      { title: "Email Leads", count: leads?.total || 0 },
      { title: "Career Applications", count: careers?.total || 0 }
    ]
  };
}

export async function getSubmissionRows(key: string): Promise<DashboardRow[]> {
  if (key === "contact-submissions") {
    return db.select().from(contactSubmissions).orderBy(asc(contactSubmissions.id)) as Promise<DashboardRow[]>;
  }

  if (key === "email-collections") {
    return db.select().from(emailCollections).orderBy(asc(emailCollections.id)) as Promise<DashboardRow[]>;
  }

  if (key === "career-applications") {
    return db.select().from(careerApplications).orderBy(asc(careerApplications.id)) as Promise<DashboardRow[]>;
  }

  return [];
}
