import { useState } from "react";
import { Link } from "@tanstack/react-router";
import useEmblaCarousel from "embla-carousel-react";
import { useTranslation } from "react-i18next";
import { ArrowLeft, ArrowRight, ArrowUpRight, BadgeCheck, Heart, Star } from "lucide-react";
import { domainOf, externalUrl, isNewSite, type Website } from "@/lib/catalog";
import { useFavorites } from "@/hooks/use-favorites";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

function SiteImage({ site }: { site: Website }) {
  const { t } = useTranslation();
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false });
  const [selected, setSelected] = useState(0);
  const images = site.images.slice(0, 3);
  return (
    <div className="group/image relative aspect-[16/10] overflow-hidden rounded-2xl bg-muted">
      {images.length ? (
        <div ref={emblaRef} className="h-full overflow-hidden" onKeyDown={(event) => { if (event.key === "ArrowRight") emblaApi?.scrollNext(); if (event.key === "ArrowLeft") emblaApi?.scrollPrev(); }}>
          <div className="flex h-full">{images.map((image, index) => <div className="min-w-0 flex-[0_0_100%]" key={image}><img src={image} alt={`${site.name} ${index + 1}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-200 group-hover/image:scale-[1.02]" onError={(event) => { event.currentTarget.style.display = "none"; }} /></div>)}</div>
        </div>
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
          {site.logoUrl ? <img src={site.logoUrl} alt="" className="h-14 w-14 rounded-2xl object-contain" /> : <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-xl font-bold text-accent-foreground">{site.name.charAt(0)}</span>}
          <span className="text-xs text-muted-foreground">{domainOf(site.url) || t("card.noImage")}</span>
        </div>
      )}
      {images.length > 1 && <>
        <Button type="button" variant="secondary" size="icon" aria-label="Previous image" onClick={(event) => { event.preventDefault(); emblaApi?.scrollPrev(); setSelected(Math.max(0, selected - 1)); }} className="absolute start-2 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full opacity-0 shadow-sm transition-opacity group-hover/image:opacity-100"><ArrowLeft className="h-4 w-4 rtl:-scale-x-100" /></Button>
        <Button type="button" variant="secondary" size="icon" aria-label="Next image" onClick={(event) => { event.preventDefault(); emblaApi?.scrollNext(); setSelected(Math.min(images.length - 1, selected + 1)); }} className="absolute end-2 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full opacity-0 shadow-sm transition-opacity group-hover/image:opacity-100"><ArrowRight className="h-4 w-4 rtl:-scale-x-100" /></Button>
        <span className="absolute inset-x-0 bottom-2 flex justify-center gap-1">{images.map((_, index) => <span key={index} className={cn("h-1.5 w-1.5 rounded-full bg-background/70", index === selected && "w-3 bg-background")} />)}</span>
      </>}
    </div>
  );
}

export default function WebsiteCard({ site, variant = "standard", rank }: { site: Website; variant?: "feature" | "standard" | "compact" | "ranked"; rank?: number }) {
  const { t, i18n } = useTranslation();
  const { has, toggle } = useFavorites();
  const saved = has(site.id);
  if (variant === "ranked") return (
    <div className="flex items-center gap-4 py-4">
      <span className="w-5 text-sm font-semibold text-muted-foreground">{rank}</span>
      <Link to="/site/$slug" params={{ slug: site.slug }} className="flex min-w-0 flex-1 items-center gap-3">
        {site.logoUrl ? <img src={site.logoUrl} alt="" className="h-11 w-11 rounded-xl object-contain" /> : <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-muted font-bold">{site.name.charAt(0)}</span>}
        <span className="min-w-0"><span className="flex items-center gap-1 truncate text-sm font-semibold">{site.name}{site.verified && <BadgeCheck className="h-4 w-4 shrink-0 text-primary" />}</span><span className="block truncate text-xs text-muted-foreground">{site.category}</span></span>
      </Link>
      <span className="flex items-center gap-1 text-xs text-muted-foreground"><Star className="h-3.5 w-3.5 fill-foreground text-foreground" />{site.reviewCount ? site.rating.toFixed(1) : t("card.new")}</span>
    </div>
  );
  return (
    <article className="group relative min-w-0">
      <Link to="/site/$slug" params={{ slug: site.slug }} className="block rounded-2xl focus-visible:outline-none">
        <SiteImage site={site} />
        <div className={cn("space-y-2 px-0.5 pt-3", variant === "compact" && "space-y-1")}>
          <div className="flex items-start justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              {site.logoUrl && <img src={site.logoUrl} alt="" className="h-5 w-5 shrink-0 rounded-md object-contain" />}
              <h3 className="truncate text-sm font-semibold">{site.name}</h3>{site.verified && <BadgeCheck className="h-4 w-4 shrink-0 text-primary" aria-label={t("card.verified")} />}
            </div>
            <span className="flex shrink-0 items-center gap-1 text-xs"><Star className="h-3.5 w-3.5 fill-foreground text-foreground" />{site.reviewCount ? <>{site.rating.toFixed(1)} <span className="text-muted-foreground">({site.reviewCount})</span></> : <span className="font-medium text-primary">{t("card.new")}</span>}</span>
          </div>
          {variant !== "compact" && <p className="line-clamp-2 min-h-5 text-sm leading-5 text-muted-foreground">{i18n.language === "ar" ? site.descriptionAr || site.description : site.description}</p>}
          <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground"><span className="truncate">{site.category}</span><span className="inline-flex items-center gap-1 font-medium text-foreground">{t("card.visit")}<ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" /></span></div>
        </div>
      </Link>
      <button type="button" aria-label={saved ? t("card.saved") : t("card.save")} aria-pressed={saved} onClick={() => void toggle(site.id)} className="absolute end-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-background/90 shadow-sm transition-transform hover:scale-105">
        <Heart className={cn("h-5 w-5", saved ? "fill-primary text-primary" : "text-foreground")} strokeWidth={1.5} />
      </button>
      {isNewSite(site) && <span className="absolute start-3 top-3 rounded-full bg-background px-2.5 py-1 text-[11px] font-semibold shadow-sm">{t("card.new")}</span>}
      <a href={externalUrl(site.url)} target="_blank" rel="noreferrer" className="sr-only">{t("card.visit")}</a>
    </article>
  );
}
