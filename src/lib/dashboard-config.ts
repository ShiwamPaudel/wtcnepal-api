export type FieldType = "text" | "textarea" | "url" | "number" | "checkbox" | "email";

export type FieldConfig = {
  name: string;
  label: string;
  type: FieldType;
};

export type DashboardSection = {
  key: string;
  title: string;
  description: string;
  storage: "products" | "productCategories" | "newsEvents" | "genericSections" | "faqs";
  genericType?: string;
  singleton?: boolean;
  fields: FieldConfig[];
};

const publishingFields: FieldConfig[] = [
  { name: "rank", label: "Rank", type: "number" },
  { name: "published", label: "Published", type: "checkbox" }
];

const titleDescriptionImage: FieldConfig[] = [
  { name: "title", label: "Title", type: "text" },
  { name: "description", label: "Description", type: "textarea" },
  { name: "imageUrl", label: "Image URL", type: "url" },
  ...publishingFields
];

export const dashboardSections: DashboardSection[] = [
  {
    key: "products",
    title: "Products",
    description: "Products exposed at /api/products.",
    storage: "products",
    fields: [
      { name: "title", label: "Title", type: "text" },
      { name: "overview", label: "Overview", type: "textarea" },
      { name: "features", label: "Features HTML", type: "textarea" },
      { name: "specifications", label: "Specifications HTML", type: "textarea" },
      { name: "youtubeVideoLink", label: "YouTube URL", type: "url" },
      { name: "selectProductCategory", label: "Selected Category", type: "text" },
      { name: "chooseProductSubCategory", label: "Sub Category", type: "text" },
      { name: "brandTitle", label: "Brand Title", type: "text" },
      { name: "imageUrl", label: "Image URL", type: "url" },
      { name: "brochureUrl", label: "Brochure URL", type: "url" },
      ...publishingFields
    ]
  },
  {
    key: "product-categories",
    title: "Product Categories",
    description: "Legacy category data, including the salect_category typo.",
    storage: "productCategories",
    fields: [
      { name: "title", label: "Title", type: "text" },
      { name: "salectCategory", label: "salect_category", type: "text" },
      { name: "position", label: "Position", type: "text" },
      { name: "brandName", label: "Brand Name", type: "text" },
      { name: "brandName2", label: "Brand Name 2", type: "text" },
      ...publishingFields
    ]
  },
  {
    key: "news",
    title: "News and Events",
    description: "News exposed at /api/news-and-events.",
    storage: "newsEvents",
    fields: [
      { name: "title", label: "Title", type: "text" },
      { name: "description", label: "Description HTML", type: "textarea" },
      { name: "imageUrl", label: "Image URL", type: "url" },
      { name: "date", label: "Date", type: "text" },
      { name: "time", label: "Time", type: "text" },
      ...publishingFields
    ]
  },
  {
    key: "home-about",
    title: "Home About",
    description: "Legacy /api/tsts collection.",
    storage: "genericSections",
    genericType: "home_about",
    fields: titleDescriptionImage
  },
  {
    key: "customers",
    title: "Customers",
    description: "Customer section cards.",
    storage: "genericSections",
    genericType: "customers",
    fields: titleDescriptionImage
  },
  {
    key: "faqs",
    title: "FAQ",
    description: "Frequently asked questions.",
    storage: "faqs",
    fields: [
      { name: "question", label: "Question", type: "text" },
      { name: "answer", label: "Answer", type: "textarea" },
      ...publishingFields
    ]
  },
  {
    key: "vision-mission-values",
    title: "Vision / Mission / Values",
    description: "Legacy /api/vison-and-mission-and-values collection.",
    storage: "genericSections",
    genericType: "vision_mission_value",
    fields: titleDescriptionImage
  },
  {
    key: "banners",
    title: "Banners",
    description: "Home banners.",
    storage: "genericSections",
    genericType: "banner",
    fields: [
      { name: "description", label: "Description", type: "textarea" },
      { name: "imageUrl", label: "Image URL", type: "url" },
      ...publishingFields
    ]
  },
  {
    key: "team-members",
    title: "Team Members",
    description: "People listed at /api/team-members.",
    storage: "genericSections",
    genericType: "team_member",
    fields: [
      { name: "name", label: "Name", type: "text" },
      { name: "position", label: "Position", type: "text" },
      { name: "details", label: "Details HTML", type: "textarea" },
      { name: "imageUrl", label: "Image URL", type: "url" },
      ...publishingFields
    ]
  },
  {
    key: "team-intro",
    title: "Team Intro",
    description: "Legacy /api/out-teams collection.",
    storage: "genericSections",
    genericType: "team_intro",
    fields: [
      { name: "title", label: "Title", type: "text" },
      { name: "description", label: "Description", type: "textarea" },
      ...publishingFields
    ]
  },
  {
    key: "directors",
    title: "Directors",
    description: "Meet our directors content.",
    storage: "genericSections",
    genericType: "director",
    fields: [
      { name: "title", label: "Title", type: "text" },
      { name: "description", label: "Description", type: "textarea" },
      { name: "name", label: "Name", type: "text" },
      { name: "position", label: "Position", type: "text" },
      { name: "companyName", label: "Company Name", type: "text" },
      { name: "imageUrl", label: "Image URL", type: "url" },
      ...publishingFields
    ]
  },
  {
    key: "about-banner",
    title: "About Banner",
    description: "Single about page banner.",
    storage: "genericSections",
    genericType: "about_banner",
    singleton: true,
    fields: [
      { name: "title", label: "Title", type: "text" },
      { name: "imageUrl", label: "Image URL", type: "url" },
      ...publishingFields
    ]
  },
  {
    key: "contact-section",
    title: "Contact Section",
    description: "Single contact section.",
    storage: "genericSections",
    genericType: "contact_section",
    singleton: true,
    fields: [
      { name: "title", label: "Title", type: "text" },
      { name: "imageUrl", label: "Image URL", type: "url" },
      { name: "phone", label: "Phone", type: "text" },
      { name: "email", label: "Email", type: "email" },
      { name: "address", label: "Address", type: "textarea" },
      ...publishingFields
    ]
  },
  {
    key: "footer",
    title: "Footer Social Links",
    description: "Social URLs exposed at /api/footer-sections.",
    storage: "genericSections",
    genericType: "footer_section",
    fields: [
      { name: "youtubeUrl", label: "YouTube URL", type: "url" },
      { name: "twitterUrl", label: "Twitter URL", type: "url" },
      { name: "tiktokUrl", label: "TikTok URL", type: "url" },
      { name: "facebookUrl", label: "Facebook URL", type: "url" },
      { name: "instagramUrl", label: "Instagram URL", type: "url" },
      ...publishingFields
    ]
  },
  {
    key: "popup-banners",
    title: "Popup Banners",
    description: "Popup banner links and visibility.",
    storage: "genericSections",
    genericType: "popup_banner",
    fields: [
      { name: "title", label: "Title", type: "text" },
      { name: "imageUrl", label: "Image URL", type: "url" },
      { name: "link", label: "Link URL", type: "url" },
      { name: "isActive", label: "Active", type: "checkbox" },
      ...publishingFields
    ]
  },
  {
    key: "partners",
    title: "Partners",
    description: "Partner logos and URLs.",
    storage: "genericSections",
    genericType: "partner",
    fields: [
      { name: "title", label: "Title", type: "text" },
      { name: "imageUrl", label: "Image URL", type: "url" },
      { name: "url", label: "Partner URL", type: "url" },
      ...publishingFields
    ]
  },
  {
    key: "testimonials",
    title: "Testimonials",
    description: "Customer testimonials.",
    storage: "genericSections",
    genericType: "testimonial",
    fields: [
      { name: "title", label: "Title", type: "text" },
      { name: "description", label: "Description", type: "textarea" },
      { name: "name", label: "Name", type: "text" },
      { name: "position", label: "Position", type: "text" },
      { name: "imageUrl", label: "Image URL", type: "url" },
      ...publishingFields
    ]
  }
];

export const submissionSections = [
  { key: "contact-submissions", title: "Contact Submissions" },
  { key: "email-collections", title: "Email Collection Leads" },
  { key: "career-applications", title: "Career Applications" }
];

export function getDashboardSection(key: string) {
  return dashboardSections.find((section) => section.key === key);
}
