import { loadEnvConfig } from "@next/env";
import { count } from "drizzle-orm";

type Db = typeof import("../src/db/client").db;
type Schema = typeof import("../src/db/schema");

let db: Db;
let faqs: Schema["faqs"];
let genericSections: Schema["genericSections"];
let newsEvents: Schema["newsEvents"];
let productCategories: Schema["productCategories"];
let products: Schema["products"];

async function isEmpty(table: "products" | "productCategories" | "newsEvents" | "faqs" | "genericSections") {
  if (table === "products") return ((await db.select({ total: count() }).from(products))[0]?.total || 0) === 0;
  if (table === "productCategories") return ((await db.select({ total: count() }).from(productCategories))[0]?.total || 0) === 0;
  if (table === "newsEvents") return ((await db.select({ total: count() }).from(newsEvents))[0]?.total || 0) === 0;
  if (table === "faqs") return ((await db.select({ total: count() }).from(faqs))[0]?.total || 0) === 0;
  return ((await db.select({ total: count() }).from(genericSections))[0]?.total || 0) === 0;
}

async function main() {
  loadEnvConfig(process.cwd());
  const clientModule = await import("../src/db/client");
  const schemaModule = await import("../src/db/schema");
  db = clientModule.db;
  faqs = schemaModule.faqs;
  genericSections = schemaModule.genericSections;
  newsEvents = schemaModule.newsEvents;
  productCategories = schemaModule.productCategories;
  products = schemaModule.products;

  if (await isEmpty("productCategories")) {
    await db.insert(productCategories).values([
      {
        title: "Diagnostic Equipments/ Reagent Kits",
        salectCategory: "Diagnostic Equipments/ Reagent Kits",
        position: "1",
        brandName: "DiaSorin",
        brandName2: "BioSystems",
        rank: 1
      },
      {
        title: "Disinfectant And House Keeping",
        salectCategory: "Disinfectant And House Keeping",
        position: "2",
        brandName: "Eppendorf",
        brandName2: "iSens",
        rank: 2
      },
      {
        title: "Dermatology (Skin Care & Beauty) Products",
        salectCategory: "Dermatology (Skin Care & Beauty) Products",
        position: "3",
        brandName: "Neomedica",
        brandName2: "DiaSorin",
        rank: 3
      },
      {
        title: "Medical And Critical Care Devices",
        salectCategory: "Medical And Critical Care Devices",
        position: "4",
        brandName: "BioSystems",
        brandName2: "Eppendorf",
        rank: 4
      }
    ]);
  }

  if (await isEmpty("products")) {
    await db.insert(products).values([
      {
        title: "Sample Diagnostic Analyzer",
        overview: "A sample diagnostic product record for local API testing.",
        features: "<ul><li>Reliable sample throughput</li><li>Compact design</li></ul>",
        specifications: "<p>Dimensions and specifications can be added here.</p>",
        youtubeVideoLink: "https://www.youtube.com/",
        selectProductCategory: "Diagnostic Equipments/ Reagent Kits",
        chooseProductSubCategory: "Analyzer",
        brandTitle: "DiaSorin",
        imageUrl: "https://placehold.co/900x600/png?text=WTC+Product",
        brochureUrl: "https://example.com/sample-brochure.pdf",
        rank: 1
      }
    ]);
  }

  if (await isEmpty("newsEvents")) {
    await db.insert(newsEvents).values([
      {
        title: "WTC Nepal Product Showcase",
        description: "<p>Sample news and events content.</p>",
        imageUrl: "https://placehold.co/900x500/png?text=WTC+News",
        date: "2026-01-01",
        time: "10:00 AM",
        rank: 1
      }
    ]);
  }

  if (await isEmpty("faqs")) {
    await db.insert(faqs).values([
      {
        question: "How do I add product media?",
        answer: "Host the image or PDF externally and paste the absolute URL in the dashboard.",
        rank: 1
      }
    ]);
  }

  if (await isEmpty("genericSections")) {
    await db.insert(genericSections).values([
      {
        type: "banner",
        description: "Healthcare technology and diagnostics solutions for Nepal.",
        imageUrl: "https://placehold.co/1600x700/png?text=WTC+Nepal",
        rank: 1
      },
      {
        type: "home_about",
        title: "About WTC Nepal",
        description: "<p>WTC Nepal supplies diagnostic and medical technology products.</p>",
        imageUrl: "https://placehold.co/900x600/png?text=About",
        rank: 1
      },
      {
        type: "customers",
        title: "Trusted Customers",
        description: "Hospitals, laboratories, and healthcare organizations.",
        imageUrl: "https://placehold.co/600x400/png?text=Customers",
        rank: 1
      },
      {
        type: "vision_mission_value",
        title: "Our Vision",
        description: "To support reliable healthcare access through quality products.",
        imageUrl: "https://placehold.co/600x400/png?text=Vision",
        rank: 1
      },
      {
        type: "contact_section",
        title: "Contact WTC Nepal",
        imageUrl: "https://placehold.co/900x400/png?text=Contact",
        phone: "+977-1-0000000",
        email: "info@example.com",
        address: "Kathmandu, Nepal",
        rank: 1
      },
      {
        type: "about_banner",
        title: "About Us",
        imageUrl: "https://placehold.co/1600x500/png?text=About+WTC",
        rank: 1
      },
      {
        type: "footer_section",
        facebookUrl: "https://facebook.com/",
        instagramUrl: "https://instagram.com/",
        youtubeUrl: "https://youtube.com/",
        twitterUrl: "https://x.com/",
        tiktokUrl: "https://tiktok.com/",
        rank: 1
      },
      {
        type: "popup_banner",
        title: "New Product Brochure",
        imageUrl: "https://placehold.co/700x500/png?text=Popup",
        link: "https://example.com/sample-brochure.pdf",
        isActive: true,
        rank: 1
      },
      {
        type: "partner",
        title: "DiaSorin",
        imageUrl: "https://placehold.co/400x200/png?text=DiaSorin",
        url: "https://www.diasorin.com/",
        rank: 1
      },
      {
        type: "testimonial",
        title: "Reliable Service",
        description: "WTC Nepal has been a reliable partner for our laboratory.",
        name: "Sample Client",
        position: "Lab Director",
        imageUrl: "https://placehold.co/300x300/png?text=Client",
        rank: 1
      },
      {
        type: "team_member",
        name: "Sample Team Member",
        position: "Product Specialist",
        details: "<p>Team member details.</p>",
        imageUrl: "https://placehold.co/400x400/png?text=Team",
        rank: 1
      },
      {
        type: "team_intro",
        title: "Our Team",
        description: "A dedicated team supporting healthcare partners.",
        rank: 1
      },
      {
        type: "director",
        title: "Meet Our Director",
        description: "Leadership profile content.",
        name: "Sample Director",
        position: "Director",
        companyName: "WTC Nepal",
        imageUrl: "https://placehold.co/400x500/png?text=Director",
        rank: 1
      }
    ]);
  }

  const productsCount = await db.select({ total: count() }).from(products);
  const categoryCount = await db.select({ total: count() }).from(productCategories);
  const sectionCount = await db.select({ total: count() }).from(genericSections);
  const newsCount = await db.select({ total: count() }).from(newsEvents);
  const faqCount = await db.select({ total: count() }).from(faqs);

  console.log("Seed complete.", {
    products: productsCount[0]?.total || 0,
    productCategories: categoryCount[0]?.total || 0,
    sections: sectionCount[0]?.total || 0,
    news: newsCount[0]?.total || 0,
    faqs: faqCount[0]?.total || 0
  });
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
