import { and, asc, desc, eq, sql } from "drizzle-orm";
import { db } from "@/db/client";
import {
  careerApplications,
  contactSubmissions,
  emailCollections,
  faqs,
  genericSections,
  newsEvents,
  productCategories,
  products,
  type Faq,
  type GenericSection,
  type NewsEvent,
  type Product,
  type ProductCategory
} from "@/db/schema";
import { getPagination, json, strapiError, wantsRankDesc } from "@/lib/http";
import { ipFromHeaders, rateLimit } from "@/lib/rate-limit";
import { brochure, media, relationTitle, strapiCollection, strapiSingle } from "@/lib/strapi";
import { intValue, isEmail, safeUrl, textValue } from "@/lib/validators";

export const dynamic = "force-dynamic";

function productMapper(row: Product) {
  return {
    title: row.title,
    overview: row.overview,
    features: row.features,
    specifications: row.specifications,
    Youtube_video_Link: row.youtubeVideoLink,
    select_product_category: row.selectProductCategory,
    choose_product_sub_category: row.chooseProductSubCategory,
    image: media(row.imageUrl),
    Brochure: brochure(row.brochureUrl),
    brand_name: relationTitle(row.id, row.brandTitle),
    rank: row.rank
  };
}

function productCategoryMapper(row: ProductCategory) {
  return {
    title: row.title,
    salect_category: row.salectCategory,
    position: row.position,
    brand_name: row.brandName,
    brand_name2: row.brandName2,
    rank: row.rank
  };
}

function newsMapper(row: NewsEvent) {
  return {
    title: row.title,
    description: row.description,
    image: media(row.imageUrl),
    rank: row.rank,
    date: row.date,
    time: row.time
  };
}

function faqMapper(row: Faq) {
  return {
    question: row.question,
    answer: row.answer,
    rank: row.rank
  };
}

function sectionMapper(type: string, row: GenericSection) {
  const common = {
    title: row.title,
    description: row.description,
    image: media(row.imageUrl),
    rank: row.rank
  };

  if (type === "banner") {
    return { description: row.description, image: media(row.imageUrl), rank: row.rank };
  }

  if (type === "team_member") {
    return {
      name: row.name,
      position: row.position,
      details: row.details,
      image: media(row.imageUrl),
      rank: row.rank
    };
  }

  if (type === "team_intro") {
    return { title: row.title, description: row.description, rank: row.rank };
  }

  if (type === "director") {
    return {
      title: row.title,
      description: row.description,
      name: row.name,
      position: row.position,
      company_name: row.companyName,
      image: media(row.imageUrl),
      rank: row.rank
    };
  }

  if (type === "about_banner") {
    return { title: row.title, image: media(row.imageUrl) };
  }

  if (type === "contact_section") {
    return {
      title: row.title,
      image: media(row.imageUrl),
      phone: row.phone,
      email: row.email,
      address: row.address
    };
  }

  if (type === "footer_section") {
    return {
      Youtube_Url: row.youtubeUrl,
      Twitter_url: row.twitterUrl,
      Tiktok_Url: row.tiktokUrl,
      Facebook_Url: row.facebookUrl,
      Instagram_Url: row.instagramUrl
    };
  }

  if (type === "popup_banner") {
    return {
      title: row.title,
      image: media(row.imageUrl),
      link: row.link,
      is_active: row.isActive,
      rank: row.rank
    };
  }

  if (type === "partner") {
    return {
      title: row.title,
      image: media(row.imageUrl),
      url: row.url,
      rank: row.rank
    };
  }

  if (type === "testimonial") {
    return {
      title: row.title,
      description: row.description,
      name: row.name,
      position: row.position,
      image: media(row.imageUrl),
      rank: row.rank
    };
  }

  return common;
}

async function publishedProducts(url: URL) {
  const { start, limit } = getPagination(url);
  const orderBy = wantsRankDesc(url) ? desc(products.rank) : asc(products.rank);
  const rows = await db
    .select()
    .from(products)
    .where(eq(products.published, true))
    .orderBy(orderBy)
    .limit(limit)
    .offset(start);
  const [count] = await db
    .select({ total: sql<number>`count(*)` })
    .from(products)
    .where(eq(products.published, true));

  return strapiCollection(rows, productMapper, { start, limit, total: Number(count?.total || 0) });
}

async function publishedSections(type: string, url: URL) {
  const orderBy = wantsRankDesc(url) ? desc(genericSections.rank) : asc(genericSections.rank);
  const rows = await db
    .select()
    .from(genericSections)
    .where(and(eq(genericSections.type, type), eq(genericSections.published, true)))
    .orderBy(orderBy);

  return rows;
}

export async function GET(request: Request, context: { params: Promise<{ slug?: string[] }> }) {
  const { slug = [] } = await context.params;
  const [resource, id] = slug;
  const url = new URL(request.url);

  if (!resource) {
    return json({
      data: {
        name: "WTC Nepal CMS API",
        status: "ok"
      }
    });
  }

  if (resource === "products") {
    if (id) {
      const row = await db.query.products.findFirst({
        where: and(eq(products.id, Number(id)), eq(products.published, true))
      });
      return json(strapiSingle(row, productMapper));
    }
    return json(await publishedProducts(url));
  }

  if (resource === "product-categories") {
    const rows = await db
      .select()
      .from(productCategories)
      .where(eq(productCategories.published, true))
      .orderBy(wantsRankDesc(url) ? desc(productCategories.rank) : asc(productCategories.rank));
    return json(strapiCollection(rows, productCategoryMapper));
  }

  if (resource === "news-and-events") {
    if (id) {
      const row = await db.query.newsEvents.findFirst({
        where: and(eq(newsEvents.id, Number(id)), eq(newsEvents.published, true))
      });
      return json(strapiSingle(row, newsMapper));
    }
    const rows = await db
      .select()
      .from(newsEvents)
      .where(eq(newsEvents.published, true))
      .orderBy(wantsRankDesc(url) ? desc(newsEvents.rank) : asc(newsEvents.rank));
    return json(strapiCollection(rows, newsMapper));
  }

  if (resource === "faq-question-and-answers") {
    const rows = await db
      .select()
      .from(faqs)
      .where(eq(faqs.published, true))
      .orderBy(wantsRankDesc(url) ? desc(faqs.rank) : asc(faqs.rank));
    return json(strapiCollection(rows, faqMapper));
  }

  const sectionResources: Record<string, { type: string; single?: boolean }> = {
    tsts: { type: "home_about" },
    customers: { type: "customers" },
    "vison-and-mission-and-values": { type: "vision_mission_value" },
    banners: { type: "banner" },
    "team-members": { type: "team_member" },
    "out-teams": { type: "team_intro" },
    "meet-our-directors": { type: "director" },
    "about-banner": { type: "about_banner", single: true },
    "contact-section": { type: "contact_section", single: true },
    "footer-sections": { type: "footer_section" },
    "popup-banners": { type: "popup_banner" },
    "our-partners": { type: "partner" },
    "Our-partner": { type: "partner" },
    testimonials: { type: "testimonial" }
  };

  const sectionResource = sectionResources[resource];
  if (sectionResource) {
    const rows = await publishedSections(sectionResource.type, url);
    if (sectionResource.single) {
      return json(strapiSingle(rows[0], (row) => sectionMapper(sectionResource.type, row)));
    }
    return json(strapiCollection(rows, (row) => sectionMapper(sectionResource.type, row)));
  }

  return strapiError("Endpoint not found.", 404);
}

async function readStrapiData(request: Request) {
  const body = await request.json().catch(() => null);
  return body && typeof body === "object" && "data" in body ? (body.data as Record<string, unknown>) : {};
}

export async function POST(request: Request, context: { params: Promise<{ slug?: string[] }> }) {
  const { slug = [] } = await context.params;
  const [resource] = slug;
  const ip = ipFromHeaders(request.headers);

  if (!rateLimit(`${ip}:${resource}`, 10, 60_000)) {
    return strapiError("Too many requests. Please try again shortly.", 429);
  }

  if (resource === "contacts") {
    const data = await readStrapiData(request);
    const fullName = textValue(data.full_name as string);
    const email = textValue(data.email as string);
    const message = textValue(data.message as string);

    if (!fullName || !isEmail(email) || !message) {
      return strapiError("full_name, valid email, and message are required.");
    }

    const [created] = await db
      .insert(contactSubmissions)
      .values({ fullName, email, message })
      .returning();
    return json(strapiSingle(created, (row) => ({ full_name: row.fullName, email: row.email, message: row.message })));
  }

  if (resource === "email-collections") {
    const data = await readStrapiData(request);
    const name = textValue(data.name as string);
    const email = textValue(data.email as string);
    const mobile = textValue(data.mobile as string);
    const companyName = textValue(data.company_name as string);
    const message = textValue(data.message as string);

    if (!name || !isEmail(email)) {
      return strapiError("name and valid email are required.");
    }

    const [created] = await db
      .insert(emailCollections)
      .values({ name, email, mobile, companyName, message })
      .returning();
    return json(
      strapiSingle(created, (row) => ({
        name: row.name,
        email: row.email,
        mobile: row.mobile,
        company_name: row.companyName,
        message: row.message
      }))
    );
  }

  if (resource === "sc-xcs") {
    const form = await request.formData().catch(() => null);
    if (!form) {
      return strapiError("Expected multipart/form-data body.");
    }

    const rawData = textValue(form.get("data"));
    let data: Record<string, unknown> = {};

    if (rawData) {
      try {
        data = JSON.parse(rawData) as Record<string, unknown>;
      } catch {
        return strapiError("Invalid JSON in multipart data field.");
      }
    }

    const file = form.get("files.Resume");

    const resumeFile = file instanceof File ? file : null;
    const resumeUrl = safeUrl(data.resume_url);

    const [created] = await db
      .insert(careerApplications)
      .values({
        name: textValue(data.Name),
        email: textValue(data.Email),
        mobile: textValue(data.Mobile),
        message: textValue(data.Message),
        jobPosition: textValue(data.jobPosition),
        rank: intValue(data.rank),
        resumeUrl,
        resumeFilename: resumeFile?.name || "",
        resumeMimeType: resumeFile?.type || "",
        resumeSize: resumeFile?.size || 0
      })
      .returning();

    return json(
      strapiSingle(created, (row) => ({
        Name: row.name,
        Email: row.email,
        Mobile: row.mobile,
        Message: row.message,
        jobPosition: row.jobPosition,
        rank: row.rank,
        resume_url: row.resumeUrl,
        Resume: {
          filename: row.resumeFilename,
          mime: row.resumeMimeType,
          size: row.resumeSize
        }
      }))
    );
  }

  return strapiError("Endpoint not found.", 404);
}
