import { useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";
import { ArrowRight, LoaderCircle, MailCheck } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function AuthDialog() {
  const { t, i18n } = useTranslation();
  const { authOpen, setAuthOpen } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [confirming, setConfirming] = useState(false);

  const submit = async (event: FormEvent, mode: "sign-in" | "sign-up") => {
    event.preventDefault();
    setPending(true);
    setError("");
    const result = mode === "sign-in"
      ? await supabase.auth.signInWithPassword({ email: email.trim(), password })
      : await supabase.auth.signUp({ email: email.trim(), password, options: { emailRedirectTo: window.location.origin } });
    setPending(false);
    if (result.error) { setError(result.error.message); return; }
    if (mode === "sign-up" && !result.data.session) { setConfirming(true); return; }
    setAuthOpen(false);
    setPassword("");
  };

  const reset = (open: boolean) => {
    setAuthOpen(open);
    if (!open) { setError(""); setConfirming(false); setPassword(""); }
  };

  return (
    <Dialog open={authOpen} onOpenChange={reset}>
      <DialogContent className="max-w-md rounded-2xl p-6 sm:p-8">
        {confirming ? (
          <div className="py-6 text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-foreground"><MailCheck className="h-6 w-6" /></span>
            <DialogHeader className="mt-5 text-center sm:text-center">
              <DialogTitle className="text-2xl">{t("auth.checkEmail")}</DialogTitle>
              <DialogDescription className="pt-2 leading-6">{t("auth.checkEmailBody")}</DialogDescription>
            </DialogHeader>
            <Button className="mt-6 w-full rounded-full" onClick={() => reset(false)}>{t("common.close")}</Button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold tracking-tight">{t("auth.welcome")}</DialogTitle>
              <DialogDescription className="leading-6">{t("auth.body")}</DialogDescription>
            </DialogHeader>
            <Tabs defaultValue="sign-in" className="mt-5" onValueChange={() => setError("")}>
              <TabsList className="grid w-full grid-cols-2 rounded-full bg-muted p-1">
                <TabsTrigger value="sign-in" className="rounded-full">{t("auth.signIn")}</TabsTrigger>
                <TabsTrigger value="sign-up" className="rounded-full">{t("auth.signUp")}</TabsTrigger>
              </TabsList>
              {(["sign-in", "sign-up"] as const).map((mode) => (
                <TabsContent key={mode} value={mode}>
                  <form onSubmit={(event) => void submit(event, mode)} className="mt-5 space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor={`email-${mode}`}>{t("auth.email")}</Label>
                      <Input id={`email-${mode}`} type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="name@example.dz" className="h-12 rounded-xl" dir="ltr" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor={`password-${mode}`}>{t("auth.password")}</Label>
                      <Input id={`password-${mode}`} type="password" autoComplete={mode === "sign-in" ? "current-password" : "new-password"} required minLength={8} value={password} onChange={(event) => setPassword(event.target.value)} className="h-12 rounded-xl" dir="ltr" />
                    </div>
                    {error && <p role="alert" className="rounded-xl bg-secondary px-4 py-3 text-sm text-destructive">{error}</p>}
                    <Button type="submit" disabled={pending} className="h-12 w-full rounded-full font-semibold">
                      {pending ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <>{mode === "sign-in" ? t("auth.signInAction") : t("auth.signUpAction")}<ArrowRight className="h-4 w-4 rtl:-scale-x-100" /></>}
                    </Button>
                  </form>
                </TabsContent>
              ))}
            </Tabs>
            <p className="mt-5 text-center text-xs leading-5 text-muted-foreground">{i18n.language === "ar" ? "بالمتابعة، أنت توافق على شروط الاستخدام وسياسة الخصوصية." : "En continuant, vous acceptez les conditions d’utilisation et la politique de confidentialité."}</p>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
