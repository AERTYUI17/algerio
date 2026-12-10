import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { ArrowRight, BookOpen, BriefcaseBusiness, Cpu, GraduationCap, HeartPulse, Landmark, MapPin, Newspaper, Plus, ShoppingBag, ArrowUpRight } from "lucide-react";
import type { CategoryCount, Website, WilayaCount } from "@/lib/catalog";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import WebsiteCard from "@/components/public/WebsiteCard";
import { Button } from "@/components/ui/button";

export function SectionHeading({ title, subtitle, action }: { title: string; subtitle?: string; action?: { label: string; to: string } }) {
  return <div className="mb-6 flex items-end justify-between gap-4"><div><h2 className="text-2xl font-bold tracking-tight sm:text-[28px]">{title}</h2>{subtitle && <p className="mt-1.5 text-sm text-muted-foreground">{subtitle}</p>}</div>{action && <Link to={action.to} className="hidden items-center gap-1 text-sm font-semibold text-primary sm:flex">{action.label}<ArrowRight className="h-4 w-4 rtl:-scale-x-100" /></Link>}</div>;
}

export function WebsiteCarousel({ sites, title, subtitle, compact = false }: { sites: Website[]; title: string; subtitle?: string; compact?: boolean }) {
  if (sites.length < 4) return null;
  return <section><SectionHeading title={title} subtitle={subtitle} /><Carousel opts={{ align: "start", loop: false }} className="group"><CarouselContent className="-ms-4">{sites.map((site) => <CarouselItem key={site.id} className={compact ? "basis-[78%] ps-4 sm:basis-1/3 lg:basis-1/4 xl:basis-1/6" : "basis-[86%] ps-4 sm:basis-1/2 lg:basis-1/3 xl:basis-1/4"}><WebsiteCard site={site} variant={compact ? "compact" : "standard"} /></CarouselItem>)}</CarouselContent><CarouselPrevious className="-start-4 top-[38%] hidden h-9 w-9 bg-background opacity-0 shadow-sm group-hover:opacity-100 md:flex" /><CarouselNext className="-end-4 top-[38%] hidden h-9 w-9 bg-background opacity-0 shadow-sm group-hover:opacity-100 md:flex" /></Carousel></section>;
}

const iconMap = { Newspaper, BriefcaseBusiness, ShoppingBag, GraduationCap, HeartPulse, Landmark, Cpu, BookOpen };
export function CategoryGrid({ categories, title, subtitle }: { categories: CategoryCount[]; title: string; subtitle?: string }) {
  const { i18n } = useTranslation();
  if (categories.length < 4) return null;
  return <section><SectionHeading title={title} subtitle={subtitle} /><div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">{categories.slice(0, 8).map((category) => { const Icon = iconMap[(category.icon ?? "BookOpen") as keyof typeof iconMap] ?? BookOpen; return <Link key={category.id || category.slug} to="/explore" search={{ category: category.slug }} className="group rounded-2xl border border-border bg-card p-4 transition-colors duration-200 hover:border-primary hover:bg-accent sm:p-5"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-accent-foreground"><Icon className="h-5 w-5" strokeWidth={1.5} /></span><span className="mt-4 block truncate text-sm font-semibold">{i18n.language === "ar" ? category.nameAr || category.name : category.name}</span><span className="mt-1 block text-xs text-muted-foreground">{category.count}</span><ArrowUpRight className="mt-3 h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:text-primary rtl:-scale-x-100" /></Link>; })}</div></section>;
}

export function RegionCarousel({ wilayas, title, subtitle }: { wilayas: WilayaCount[]; title: string; subtitle?: string }) {
  const { i18n } = useTranslation();
  const eligible = wilayas.filter((item) => item.photoUrl);
  if (eligible.length < 4) return null;
  return <section><SectionHeading title={title} subtitle={subtitle} /><Carousel opts={{ align: "start" }}><CarouselContent className="-ms-4">{eligible.map((wilaya) => <CarouselItem key={wilaya.id} className="basis-[75%] ps-4 sm:basis-1/3 lg:basis-1/4"><Link to="/explore" search={{ wilaya: wilaya.slug }} className="group relative block aspect-[4/3] overflow-hidden rounded-2xl bg-muted"><img src={wilaya.photoUrl ?? ""} alt={wilaya.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]" /><span className="absolute inset-0 bg-foreground/20" /><span className="absolute inset-x-0 bottom-0 bg-background/95 p-4"><span className="flex items-center gap-1.5 text-sm font-semibold"><MapPin className="h-4 w-4 text-primary" strokeWidth={1.5} />{i18n.language === "ar" ? wilaya.nameAr || wilaya.name : wilaya.name}</span><span className="mt-1 block text-xs text-muted-foreground">{wilaya.count}</span></span></Link></CarouselItem>)}</CarouselContent></Carousel></section>;
}

export function CommunityBanner({ count }: { count: number }) {
  const { t } = useTranslation();
  return <section className="overflow-hidden rounded-2xl bg-accent px-6 py-8 sm:px-10 sm:py-10"><div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center"><div><span className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-background text-primary"><Plus className="h-5 w-5" strokeWidth={1.5} /></span><h2 className="text-2xl font-bold tracking-tight">{t("community.title")}</h2><p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">{t("community.body")}</p>{count > 0 && <p className="mt-3 text-sm font-semibold text-primary"><span className="text-xl">{count.toLocaleString(i18nSafe())}</span> {t("community.counter")}</p>}</div><Button asChild className="h-12 shrink-0 rounded-full px-6"><Link to="/submit">{t("community.action")}<ArrowRight className="h-4 w-4 rtl:-scale-x-100" /></Link></Button></div></section>;
}
function i18nSafe() { return typeof document !== "undefined" && document.documentElement.dir === "rtl" ? "ar-DZ" : "fr-DZ"; }

export function RankedSites({ sites, title }: { sites: Website[]; title: string }) {
  if (!sites.length) return null;
  return <section><SectionHeading title={title} /><div className="divide-y divide-border rounded-2xl border border-border px-5">{sites.slice(0, 5).map((site, index) => <WebsiteCard key={site.id} site={site} variant="ranked" rank={index + 1} />)}</div></section>;
}
