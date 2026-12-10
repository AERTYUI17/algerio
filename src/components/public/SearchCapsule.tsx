import { useEffect, useRef, useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { Check, ChevronDown, LoaderCircle, MapPin, Search } from "lucide-react";
import { categoryCountsQuery, getSearchSuggestions, wilayaCountsQuery } from "@/lib/public-data";
import type { CategoryCount, Website, WilayaCount } from "@/lib/catalog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { cn } from "@/lib/utils";

export default function SearchCapsule({ initialQuery = "", initialCategory = "", initialWilaya = "", compact = false, className }: { initialQuery?: string; initialCategory?: string; initialWilaya?: string; compact?: boolean; className?: string }) {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { data: categories = [] } = useQuery(categoryCountsQuery());
  const { data: wilayas = [] } = useQuery(wilayaCountsQuery());
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [wilaya, setWilaya] = useState(initialWilaya);
  const [suggestions, setSuggestions] = useState<{ sites: Website[]; categories: CategoryCount[] }>({ sites: [], categories: [] });
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [wilayaOpen, setWilayaOpen] = useState(false);
  const wrapper = useRef<HTMLDivElement>(null);

  useEffect(() => { setQuery(initialQuery); }, [initialQuery]);
  useEffect(() => { setCategory(initialCategory); }, [initialCategory]);
  useEffect(() => { setWilaya(initialWilaya); }, [initialWilaya]);
  useEffect(() => {
    const value = query.trim();
    if (value.length < 2) { setSuggestions({ sites: [], categories: [] }); setLoading(false); return; }
    setLoading(true);
    const timer = window.setTimeout(() => {
      void getSearchSuggestions(value).then((result) => { setSuggestions(result); setOpen(true); }).finally(() => setLoading(false));
    }, 250);
    return () => window.clearTimeout(timer);
  }, [query]);
  useEffect(() => {
    const close = (event: MouseEvent) => { if (wrapper.current && !wrapper.current.contains(event.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const submit = (event?: FormEvent) => {
    event?.preventDefault();
    setOpen(false);
    void navigate({ to: "/search", search: { q: query.trim(), category, wilaya, language: "", verified: false, rating: 0, sort: "relevance", page: 1 } });
  };

  const selectedWilaya = wilayas.find((item: WilayaCount) => item.slug === wilaya);
  if (compact) return (
    <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex h-11 items-center gap-3 rounded-full border border-border bg-background px-5 text-sm shadow-sm transition-shadow hover:shadow-md">
      <Search className="h-4 w-4 text-primary" strokeWidth={1.5} /><span className="max-w-40 truncate text-muted-foreground">{query || t("search.condensed")}</span>
    </button>
  );

  return (
    <div ref={wrapper} className={cn("relative w-full", className)}>
      <form onSubmit={submit} className="grid gap-2 rounded-2xl border border-border bg-background p-2 shadow-sm md:grid-cols-[1.4fr_0.8fr_0.9fr_auto] md:items-center md:gap-0 md:rounded-full md:p-1.5">
        <div className="relative flex min-w-0 items-center gap-3 px-4 py-2 md:py-1">
          <Search className="h-5 w-5 shrink-0 text-muted-foreground md:hidden" strokeWidth={1.5} />
          <div className="min-w-0 flex-1">
            <label htmlFor="site-search" className="block text-xs font-semibold">{t("search.question")}</label>
            <Input id="site-search" value={query} onChange={(event) => setQuery(event.target.value)} onFocus={() => query.length > 1 && setOpen(true)} placeholder={t("search.placeholder")} autoComplete="off" className="h-7 border-0 bg-transparent px-0 text-sm shadow-none outline-none focus-visible:ring-0" />
          </div>
          {loading && <LoaderCircle className="h-4 w-4 animate-spin text-muted-foreground" />}
        </div>
        <div className="border-border px-4 py-2 md:border-s md:py-1">
          <label className="block text-xs font-semibold">{t("search.category")}</label>
          <Select value={category || "all"} onValueChange={(value) => setCategory(value === "all" ? "" : value)}>
            <SelectTrigger className="h-7 w-full border-0 bg-transparent px-0 text-sm shadow-none focus:ring-0"><SelectValue placeholder={t("search.allCategories")} /></SelectTrigger>
            <SelectContent className="rounded-xl">
              <SelectItem value="all">{t("search.allCategories")}</SelectItem>
              {categories.map((item) => <SelectItem key={item.id || item.slug} value={item.slug}>{i18n.language === "ar" ? item.nameAr || item.name : item.name} ({item.count})</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div className="border-border px-4 py-2 md:border-s md:py-1">
          <label className="block text-xs font-semibold">{t("search.wilaya")}</label>
          <Popover open={wilayaOpen} onOpenChange={setWilayaOpen}>
            <PopoverTrigger asChild>
              <button type="button" className="flex h-7 w-full items-center justify-between gap-2 text-start text-sm text-muted-foreground outline-none">
                <span className="truncate">{selectedWilaya ? (i18n.language === "ar" ? selectedWilaya.nameAr || selectedWilaya.name : selectedWilaya.name) : t("search.allWilayas")}</span><ChevronDown className="h-3.5 w-3.5" />
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-72 rounded-xl p-0" align="start">
              <Command><CommandInput placeholder={t("search.wilayaPlaceholder")} /><CommandList className="max-h-72"><CommandEmpty>{t("search.noSuggestions")}</CommandEmpty><CommandGroup>
                <CommandItem value="all" onSelect={() => { setWilaya(""); setWilayaOpen(false); }}>{t("search.allWilayas")}{!wilaya && <Check className="ms-auto h-4 w-4" />}</CommandItem>
                {wilayas.map((item) => <CommandItem key={item.id || item.slug} value={`${item.name} ${item.nameAr}`} onSelect={() => { setWilaya(item.slug); setWilayaOpen(false); }}><MapPin className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />{i18n.language === "ar" ? item.nameAr || item.name : item.name}<span className="ms-auto text-xs text-muted-foreground">{item.count}</span></CommandItem>)}
              </CommandGroup></CommandList></Command>
            </PopoverContent>
          </Popover>
        </div>
        <Button type="submit" size="icon" aria-label={t("search.button")} className="h-12 w-full rounded-xl md:h-12 md:w-12 md:rounded-full"><Search className="h-5 w-5" strokeWidth={1.5} /></Button>
      </form>
      {open && (suggestions.sites.length > 0 || suggestions.categories.length > 0) && (
        <div className="absolute inset-x-0 top-[calc(100%+8px)] z-50 overflow-hidden rounded-2xl border border-border bg-popover p-2 shadow-lg">
          {suggestions.sites.map((site) => <button key={site.id} type="button" onClick={() => { setOpen(false); void navigate({ to: "/site/$slug", params: { slug: site.slug } }); }} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-start hover:bg-muted"><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-xs font-bold text-accent-foreground">{site.name.charAt(0)}</span><span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium">{site.name}</span><span className="block truncate text-xs text-muted-foreground">{site.category}</span></span></button>)}
          {suggestions.categories.map((item) => <button key={item.id} type="button" onClick={() => { setCategory(item.slug); setOpen(false); }} className="w-full rounded-xl px-3 py-2.5 text-start text-sm hover:bg-muted">{i18n.language === "ar" ? item.nameAr || item.name : item.name}<span className="ms-2 text-xs text-muted-foreground">{item.count}</span></button>)}
        </div>
      )}
    </div>
  );
}
