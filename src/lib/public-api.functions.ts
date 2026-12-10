import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const rpcNames = [
  "site_cards", "category_counts", "wilaya_counts", "search_sites", "search_suggestions",
  "featured_sites", "new_sites", "top_sites",
] as const;

const rpcSchema = z.object({
  name: z.enum(rpcNames),
  args: z.record(z.string(), z.unknown()).optional(),
});

export const callPublicRpc = createServerFn({ method: "POST" })
  .inputValidator((data) => rpcSchema.parse(data))
  .handler(async ({ data }) => {
    const baseUrl = process.env["SUPABASE_URL"];
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
    if (!baseUrl || !key) throw new Error("Public data service is unavailable");
    const response = await fetch(`${baseUrl.replace(/\/$/, "")}/rest/v1/rpc/${data.name}`, {
      method: "POST",
      headers: { apikey: key, "Content-Type": "application/json" },
      body: JSON.stringify(data.args ?? {}),
    });
    if (!response.ok) throw new Error(`Public data request failed (${response.status})`);
    return await response.json() as unknown;
  });

const tableSchema = z.object({
  table: z.enum(["posts"]),
  slug: z.string().max(180).optional(),
  limit: z.number().int().min(1).max(50).default(20),
  offset: z.number().int().min(0).default(0),
});

export const readPublicPosts = createServerFn({ method: "GET" })
  .inputValidator((data) => tableSchema.parse(data))
  .handler(async ({ data }) => {
    const baseUrl = process.env["SUPABASE_URL"];
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
    if (!baseUrl || !key) throw new Error("Public content service is unavailable");
    const query = new URLSearchParams({ select: "*", limit: String(data.limit), offset: String(data.offset) });
    if (data.slug) query.set("slug", `eq.${data.slug}`);
    else query.set("order", "published_at.desc");
    const response = await fetch(`${baseUrl.replace(/\/$/, "")}/rest/v1/posts?${query}`, { headers: { apikey: key } });
    if (!response.ok) throw new Error(`Public content request failed (${response.status})`);
    return await response.json() as unknown;
  });
