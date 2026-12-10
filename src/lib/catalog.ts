export type Locale = "fr" | "ar";

export type Website = {
  id: string;
  slug: string;
  name: string;
  url: string;
  description: string;
  descriptionAr: string;
  category: string;
  categorySlug: string;
  wilaya: string;
  wilayaSlug: string;
  logoUrl: string | null;
  images: string[];
  verified: boolean;
  rating: number;
  reviewCount: number;
  views: number;
  weeklyViews: number;
  createdAt: string;
  languages: string[];
  tags: string[];
  featured: boolean;
};

export type CategoryCount = {
  id: string;
  slug: string;
  name: string;
  nameAr: string;
  icon: string | null;
  count: number;
};

export type WilayaCount = {
  id: string;
  slug: string;
  name: string;
  nameAr: string;
  photoUrl: string | null;
  count: number;
};

export const CATEGORY_RAIL = [
  { slug: "", key: "all", icon: "LayoutGrid" },
  { slug: "actualites", key: "news", icon: "Newspaper" },
  { slug: "services", key: "services", icon: "BriefcaseBusiness" },
  { slug: "e-commerce", key: "ecommerce", icon: "ShoppingBag" },
  { slug: "education", key: "education", icon: "GraduationCap" },
  { slug: "sante", key: "health", icon: "HeartPulse" },
  { slug: "culture", key: "culture", icon: "Landmark" },
  { slug: "tech", key: "tech", icon: "Cpu" },
  { slug: "tourisme", key: "tourism", icon: "Map" },
] as const;

const record = (value: unknown): Record<string, unknown> =>
  value !== null && typeof value === "object" ? value as Record<string, unknown> : {};

const stringValue = (...values: unknown[]): string => {
  for (const value of values) if (typeof value === "string" && value.trim()) return value.trim();
  return "";
};

const numberValue = (...values: unknown[]): number => {
  for (const value of values) {
    const parsed = typeof value === "number" ? value : typeof value === "string" ? Number(value.replace(/[^0-9.-]/g, "")) : NaN;
    if (Number.isFinite(parsed)) return parsed;
  }
  return 0;
};

const booleanValue = (...values: unknown[]): boolean => values.some((value) => value === true || value === "true");

const arrayValue = (value: unknown): unknown[] => Array.isArray(value) ? value : [];

export function domainOf(url: string): string {
  try { return new URL(url.startsWith("http") ? url : `https://${url}`).hostname.replace(/^www\./, ""); }
  catch { return url.replace(/^https?:\/\//, "").split("/")[0] ?? url; }
}

export function externalUrl(url: string): string {
  return url.startsWith("http://") || url.startsWith("https://") ? url : `https://${url}`;
}

export function normalizeWebsite(value: unknown): Website {
  const row = record(value);
  const category = record(row["category"]);
  const wilaya = record(row["wilaya"]);
  const rawImages = [
    ...arrayValue(row["images"]),
    ...arrayValue(row["screenshots"]),
    ...arrayValue(row["site_images"]),
    row["screenshot_url"], row["cover_url"], row["image_url"],
  ];
  const images = rawImages.map((item) => {
    if (typeof item === "string") return item;
    const image = record(item);
    return stringValue(image["url"], image["image_url"], image["public_url"], image["screenshot_url"]);
  }).filter((url, index, all) => Boolean(url) && all.indexOf(url) === index).slice(0, 3);
  const url = stringValue(row["url"], row["website_url"], row["domain"]);
  const languages = arrayValue(row["languages"]).filter((item): item is string => typeof item === "string");
  const tags = arrayValue(row["tags"]).filter((item): item is string => typeof item === "string");
  return {
    id: stringValue(row["id"], row["site_id"], row["slug"], url),
    slug: stringValue(row["slug"], row["id"], row["site_id"], domainOf(url)),
    name: stringValue(row["name"], row["title"], domainOf(url)),
    url,
    description: stringValue(row["description_fr"], row["description"], row["short_description"], row["summary"]),
    descriptionAr: stringValue(row["description_ar"], row["arabic_description"]),
    category: stringValue(row["category_name_fr"], row["category_name"], category["name_fr"], category["name"], row["category_slug"]),
    categorySlug: stringValue(row["category_slug"], category["slug"], row["category_id"]),
    wilaya: stringValue(row["wilaya_name_fr"], row["wilaya_name"], wilaya["name_fr"], wilaya["name"], row["wilaya_code"]),
    wilayaSlug: stringValue(row["wilaya_slug"], wilaya["slug"], row["wilaya_id"], row["wilaya_code"]),
    logoUrl: stringValue(row["logo_url"], row["logo"], row["favicon_url"]) || null,
    images,
    verified: booleanValue(row["verified"], row["is_verified"]),
    rating: numberValue(row["rating_avg"], row["average_rating"], row["rating"]),
    reviewCount: numberValue(row["review_count"], row["reviews_count"], row["total_reviews"]),
    views: numberValue(row["view_count"], row["views_count"], row["total_views"], row["views"]),
    weeklyViews: numberValue(row["weekly_view_count"], row["week_views"], row["views_this_week"]),
    createdAt: stringValue(row["created_at"], row["published_at"], row["approved_at"]),
    languages,
    tags,
    featured: booleanValue(row["featured"], row["is_featured"]),
  };
}

export function normalizeCategory(value: unknown): CategoryCount {
  const row = record(value);
  return {
    id: stringValue(row["id"], row["category_id"], row["slug"]),
    slug: stringValue(row["slug"], row["category_slug"], row["id"]),
    name: stringValue(row["name_fr"], row["name"], row["label_fr"], row["category_name"]),
    nameAr: stringValue(row["name_ar"], row["label_ar"], row["category_name_ar"]),
    icon: stringValue(row["icon"], row["icon_name"]) || null,
    count: numberValue(row["site_count"], row["count"], row["sites_count"], row["total"]),
  };
}

export function normalizeWilaya(value: unknown): WilayaCount {
  const row = record(value);
  return {
    id: stringValue(row["id"], row["wilaya_id"], row["code"], row["slug"]),
    slug: stringValue(row["slug"], row["code"], row["id"]),
    name: stringValue(row["name_fr"], row["name"], row["label_fr"], row["wilaya_name"]),
    nameAr: stringValue(row["name_ar"], row["label_ar"], row["wilaya_name_ar"]),
    photoUrl: stringValue(row["photo_url"], row["image_url"], row["cover_url"]) || null,
    count: numberValue(row["site_count"], row["count"], row["sites_count"], row["total"]),
  };
}

export function asRows(value: unknown): unknown[] {
  if (Array.isArray(value)) return value;
  const row = record(value);
  for (const key of ["data", "sites", "results", "items", "categories", "wilayas"]) {
    if (Array.isArray(row[key])) return row[key] as unknown[];
  }
  return [];
}

export function isNewSite(site: Website): boolean {
  if (!site.createdAt) return false;
  return Date.now() - new Date(site.createdAt).getTime() < 7 * 24 * 60 * 60 * 1000;
}
