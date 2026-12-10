import { queryOptions } from "@tanstack/react-query";
import { callPublicRpc, readPublicPosts } from "@/lib/public-api.functions";
import { asRows, normalizeCategory, normalizeWebsite, normalizeWilaya } from "@/lib/catalog";

async function rpc(name: "site_cards" | "category_counts" | "wilaya_counts" | "search_sites" | "search_suggestions" | "featured_sites" | "new_sites" | "top_sites", args: Record<string, unknown> = {}) {
  try { return await callPublicRpc({ data: { name, args } }); }
  catch { return []; }
}

export const featuredQuery = () => queryOptions({
  queryKey: ["public", "featured"],
  queryFn: async () => asRows(await rpc("featured_sites", { limit_count: 12 })).map(normalizeWebsite),
  staleTime: 60_000,
});

export const newSitesQuery = (limit = 24, offset = 0) => queryOptions({
  queryKey: ["public", "new", limit, offset],
  queryFn: async () => asRows(await rpc("new_sites", { limit_count: limit, offset_count: offset })).map(normalizeWebsite),
  staleTime: 60_000,
});

export const topSitesQuery = (period: "week" | "all" = "all") => queryOptions({
  queryKey: ["public", "top", period],
  queryFn: async () => asRows(await rpc("top_sites", { period, limit_count: 12 })).map(normalizeWebsite),
  staleTime: 60_000,
});

export const categoryCountsQuery = () => queryOptions({
  queryKey: ["public", "categories"],
  queryFn: async () => asRows(await rpc("category_counts")).map(normalizeCategory),
  staleTime: 300_000,
});

export const wilayaCountsQuery = () => queryOptions({
  queryKey: ["public", "wilayas"],
  queryFn: async () => asRows(await rpc("wilaya_counts")).map(normalizeWilaya),
  staleTime: 300_000,
});

export const siteCardsQuery = () => queryOptions({
  queryKey: ["public", "site-count"],
  queryFn: async () => asRows(await rpc("site_cards", { limit_count: 1, offset_count: 0 })).map(normalizeWebsite),
  staleTime: 60_000,
});

export type SearchParams = { q: string; category: string; wilaya: string; language: string; verified: boolean; rating: number; sort: string; page: number };

export const searchSitesQuery = (params: SearchParams) => queryOptions({
  queryKey: ["public", "search", params],
  queryFn: async () => asRows(await rpc("search_sites", {
    search_query: params.q || null,
    category_slug: params.category || null,
    wilaya_slug: params.wilaya || null,
    language_filter: params.language || null,
    verified_only: params.verified,
    min_rating: params.rating || null,
    sort_by: params.sort,
    limit_count: 24,
    offset_count: (params.page - 1) * 24,
  })).map(normalizeWebsite),
  staleTime: 30_000,
});

export const siteBySlugQuery = (slug: string) => queryOptions({
  queryKey: ["public", "site", slug],
  queryFn: async () => {
    const rows = asRows(await rpc("site_cards", { site_slug: slug, slug_filter: slug, limit_count: 1 }));
    const site = rows.map(normalizeWebsite).find((item) => item.slug === slug) ?? rows.map(normalizeWebsite)[0] ?? null;
    return site;
  },
  staleTime: 60_000,
});

export const sitesByIdsQuery = (ids: string[]) => queryOptions({
  queryKey: ["public", "favorites", [...ids].sort()],
  queryFn: async () => {
    if (!ids.length) return [];
    const rows = asRows(await rpc("site_cards", { site_ids: ids, limit_count: Math.min(ids.length, 50) }));
    return rows.map(normalizeWebsite);
  },
  enabled: ids.length > 0,
  staleTime: 30_000,
});

export async function getSearchSuggestions(query: string) {
  if (query.trim().length < 2) return { sites: [], categories: [] };
  const rows = asRows(await rpc("search_suggestions", { search_query: query.trim(), query_text: query.trim(), limit_count: 8 }));
  const sites = rows.filter((row) => {
    const item = row as Record<string, unknown>;
    return item["type"] !== "category" && (item["url"] || item["website_url"] || item["site_id"] || item["name"]);
  }).slice(0, 5).map(normalizeWebsite);
  const categories = rows.filter((row) => (row as Record<string, unknown>)["type"] === "category").slice(0, 3).map(normalizeCategory);
  return { sites, categories };
}

export const postsQuery = (slug?: string) => queryOptions({
  queryKey: ["public", "posts", slug ?? "list"],
  queryFn: async () => {
    try { return asRows(await readPublicPosts({ data: { table: "posts", slug, limit: 20, offset: 0 } })); }
    catch { return []; }
  },
  staleTime: 300_000,
});
