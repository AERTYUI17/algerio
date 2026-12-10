import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { BookOpen, ChevronDown, Globe2, Heart, LayoutGrid, LogOut, Menu, Plus, Send, UserRound } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { categoryCountsQuery } from "@/lib/public-data";
import { setLocale } from "@/lib/i18n";
import logoAsset from "@/assets/algerio-mark.png.asset.json";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import SearchCapsule from "@/components/public/SearchCapsule";

export default function PublicHeader() {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const { user, setAuthOpen } = useAuth();
  const { data: categories = [] } = useQuery(categoryCountsQuery());
  const [condensed, setCondensed] = useState(false);
  const searchPage = location.pathname === "/explore" || location.pathname === "/search";
  useEffect(() => {
    if (!searchPage) { setCondensed(false); return; }
    const onScroll = () => setCondensed(window.scrollY > 180);
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [searchPage]);
  const toggleLanguage = () => setLocale(i18n.language === "fr" ? "ar" : "fr");
  const nav = [
    { to: "/", label: t("nav.home") }, { to: "/explore", label: t("nav.explore") }, { to: "/nouveautes", label: t("nav.new") },
  ];
  return (
    <header className="sticky top-0 z-40 h-[78px] border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-full max-w-[1280px] items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" aria-label="ALGERIO" className="flex shrink-0 items-center gap-2 text-lg font-bold tracking-tight"><img src={logoAsset.url} alt="" className="h-8 w-8 object-contain" /><span className="hidden sm:inline">ALGERIO</span></Link>
        <nav className="mx-auto hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {condensed && searchPage ? <SearchCapsule compact initialQuery={new URLSearchParams(location.searchStr).get("q") ?? ""} /> : <>
            {nav.map((item) => <Link key={item.to} to={item.to} activeOptions={{ exact: item.to === "/" }} activeProps={{ className: "text-foreground" }} className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">{item.label}</Link>)}
            <DropdownMenu><DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium text-muted-foreground outline-none hover:text-foreground">{t("nav.categories")}<ChevronDown className="h-3.5 w-3.5" /></DropdownMenuTrigger><DropdownMenuContent align="center" className="grid w-[540px] grid-cols-2 gap-1 rounded-2xl p-3">{categories.map((category) => <DropdownMenuItem key={category.id || category.slug} asChild className="rounded-xl p-3"><Link to="/explore" search={{ category: category.slug }}><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-accent-foreground"><LayoutGrid className="h-4 w-4" strokeWidth={1.5} /></span><span className="min-w-0 flex-1"><span className="block truncate font-medium">{i18n.language === "ar" ? category.nameAr || category.name : category.name}</span><span className="text-xs text-muted-foreground">{category.count}</span></span></Link></DropdownMenuItem>)}<DropdownMenuItem asChild className="rounded-xl p-3"><Link to="/categories"><BookOpen className="h-4 w-4" />{t("home.viewAll")}</Link></DropdownMenuItem></DropdownMenuContent></DropdownMenu>
            <Link to="/blog" className="text-sm font-medium text-muted-foreground hover:text-foreground">{t("nav.blog")}</Link><Link to="/about" className="text-sm font-medium text-muted-foreground hover:text-foreground">{t("nav.about")}</Link>
          </>}
        </nav>
        <div className="ms-auto flex items-center gap-2 lg:ms-0">
          <Button asChild className="hidden h-10 rounded-full px-4 text-sm sm:flex"><Link to="/submit"><Plus className="h-4 w-4" />{t("nav.submit")}</Link></Button>
          <DropdownMenu><DropdownMenuTrigger asChild><button type="button" aria-label={user ? "Account" : t("nav.signIn")} className="flex h-10 items-center gap-2 rounded-full border border-border bg-background px-2.5 transition-shadow hover:shadow-sm"><Menu className="h-4 w-4" strokeWidth={1.5} /><Avatar className="h-7 w-7"><AvatarImage src={typeof user?.user_metadata?.["avatar_url"] === "string" ? user.user_metadata["avatar_url"] : undefined} /><AvatarFallback className="bg-muted"><UserRound className="h-4 w-4" /></AvatarFallback></Avatar></button></DropdownMenuTrigger><DropdownMenuContent align="end" className="w-56 rounded-xl p-2">
            {!user ? <><DropdownMenuItem onSelect={() => setAuthOpen(true)} className="rounded-lg py-2.5 font-semibold">{t("nav.signIn")}</DropdownMenuItem><DropdownMenuItem onSelect={() => setAuthOpen(true)} className="rounded-lg py-2.5">{t("nav.signUp")}</DropdownMenuItem></> : <><DropdownMenuItem asChild className="rounded-lg py-2.5"><Link to="/favorites"><Heart className="h-4 w-4" />{t("nav.favorites")}</Link></DropdownMenuItem><DropdownMenuItem asChild className="rounded-lg py-2.5"><Link to="/my-submissions"><Send className="h-4 w-4" />{t("nav.submissions")}</Link></DropdownMenuItem><DropdownMenuSeparator /><DropdownMenuItem onSelect={() => void supabase.auth.signOut()} className="rounded-lg py-2.5"><LogOut className="h-4 w-4" />{t("nav.signOut")}</DropdownMenuItem></>}
            <DropdownMenuSeparator /><DropdownMenuItem onSelect={toggleLanguage} className="rounded-lg py-2.5"><Globe2 className="h-4 w-4" />{t("nav.language")}</DropdownMenuItem>
          </DropdownMenuContent></DropdownMenu>
          <Sheet><SheetTrigger asChild><Button variant="ghost" size="icon" className="rounded-full lg:hidden" aria-label={t("nav.menu")}><Menu className="h-5 w-5" /></Button></SheetTrigger><SheetContent side={i18n.dir() === "rtl" ? "left" : "right"} className="w-[88%] rounded-s-2xl p-6"><SheetHeader><SheetTitle className="flex items-center gap-2"><img src={logoAsset.url} alt="" className="h-8 w-8" />ALGERIO</SheetTitle><SheetDescription>{t("footer.tagline")}</SheetDescription></SheetHeader><nav className="mt-8 grid gap-1">{[...nav, { to: "/categories", label: t("nav.categories") }, { to: "/blog", label: t("nav.blog") }, { to: "/about", label: t("nav.about") }].map((item) => <SheetClose asChild key={item.to}><Link to={item.to} className="rounded-xl px-4 py-3 text-base font-medium hover:bg-muted">{item.label}</Link></SheetClose>)}<SheetClose asChild><Link to="/submit" className="mt-4 rounded-full bg-primary px-4 py-3 text-center font-semibold text-primary-foreground">{t("nav.submit")}</Link></SheetClose></nav><button type="button" onClick={toggleLanguage} className="mt-6 flex items-center gap-2 px-4 text-sm text-muted-foreground"><Globe2 className="h-4 w-4" />{t("nav.language")}</button></SheetContent></Sheet>
        </div>
      </div>
    </header>
  );
}
