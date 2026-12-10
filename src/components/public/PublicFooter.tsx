import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { Facebook, Instagram, Linkedin, LoaderCircle, Send } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import logoAsset from "@/assets/algerio-mark.png.asset.json";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function PublicFooter() {
  const { t } = useTranslation();
  const [email, setEmail] = useState("");
  const [pending, setPending] = useState(false);
  const subscribe = async (event: FormEvent) => {
    event.preventDefault(); setPending(true);
    const { error } = await supabase.functions.invoke("submit-form", { body: { type: "newsletter", email: email.trim() } });
    setPending(false);
    if (error) { toast.error(error.message); return; }
    setEmail(""); toast.success(t("footer.subscribe"));
  };
  return (
    <footer className="mt-20 border-t border-border bg-muted/40">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8 lg:py-16">
        <div><Link to="/" className="inline-flex items-center gap-2 font-bold tracking-tight"><img src={logoAsset.url} alt="ALGERIO" className="h-8 w-8 object-contain" /><span>ALGERIO</span></Link><p className="mt-4 max-w-xs text-sm leading-6 text-muted-foreground">{t("footer.tagline")}</p><div className="mt-5 flex gap-2"><a href="https://www.facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background text-muted-foreground hover:text-primary"><Facebook className="h-4 w-4" strokeWidth={1.5} /></a><a href="https://www.instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background text-muted-foreground hover:text-primary"><Instagram className="h-4 w-4" strokeWidth={1.5} /></a><a href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background text-muted-foreground hover:text-primary"><Linkedin className="h-4 w-4" strokeWidth={1.5} /></a></div></div>
        <div><h2 className="text-sm font-semibold">{t("footer.useful")}</h2><ul className="mt-4 space-y-3 text-sm text-muted-foreground"><li><Link to="/explore" search={{}} className="hover:text-primary">{t("nav.explore")}</Link></li><li><Link to="/nouveautes" className="hover:text-primary">{t("nav.new")}</Link></li><li><Link to="/categories" className="hover:text-primary">{t("nav.categories")}</Link></li><li><Link to="/submit" className="hover:text-primary">{t("nav.submit")}</Link></li><li><Link to="/blog" className="hover:text-primary">{t("nav.blog")}</Link></li></ul></div>
        <div><h2 className="text-sm font-semibold">{t("footer.legal")}</h2><ul className="mt-4 space-y-3 text-sm text-muted-foreground"><li><Link to="/about" className="hover:text-primary">{t("nav.about")}</Link></li><li><Link to="/terms" className="hover:text-primary">{t("footer.terms")}</Link></li><li><Link to="/privacy" className="hover:text-primary">{t("footer.privacy")}</Link></li><li><Link to="/contact" className="hover:text-primary">{t("footer.contact")}</Link></li></ul></div>
        <div><h2 className="text-sm font-semibold">{t("footer.newsletter")}</h2><p className="mt-4 text-sm leading-6 text-muted-foreground">{t("footer.newsletterBody")}</p><form onSubmit={(event) => void subscribe(event)} className="mt-4 flex gap-2"><Input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder={t("footer.email")} aria-label={t("footer.email")} className="h-11 min-w-0 rounded-full bg-background" dir="ltr" /><Button size="icon" disabled={pending} aria-label={t("footer.subscribe")} className="h-11 w-11 shrink-0 rounded-full">{pending ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4 rtl:-scale-x-100" />}</Button></form></div>
      </div>
      <div className="border-t border-border"><div className="mx-auto flex max-w-[1280px] flex-col gap-2 px-4 py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8"><p>© {new Date().getFullYear()} ALGERIO. {t("footer.rights")}</p><p>Alger, Algérie · contact@algerio.dz</p></div></div>
    </footer>
  );
}
