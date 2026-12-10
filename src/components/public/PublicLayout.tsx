import type { ReactNode } from "react";
import PublicHeader from "@/components/public/PublicHeader";
import PublicFooter from "@/components/public/PublicFooter";
import AuthDialog from "@/components/auth/AuthDialog";
import CookieBanner from "@/components/CookieBanner";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return <div className="min-h-screen bg-background font-sans text-foreground"><a href="#main-content" className="skip-link">Aller au contenu</a><PublicHeader /><main id="main-content">{children}</main><PublicFooter /><AuthDialog /><CookieBanner /></div>;
}
