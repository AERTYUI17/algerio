import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";

const db = supabase as unknown as SupabaseClient;
const STORAGE_KEY = "algerio-favorites";
type FavoritesContextValue = { ids: string[]; ready: boolean; toggle: (siteId: string) => Promise<boolean>; has: (siteId: string) => boolean };
const FavoritesContext = createContext<FavoritesContextValue>({ ids: [], ready: false, toggle: async () => false, has: () => false });

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [ids, setIds] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    setReady(false);
    if (!user) {
      try { setIds(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]") as string[]); }
      catch { setIds([]); }
      setReady(true);
      return () => { active = false; };
    }
    void db.from("favorites").select("site_id").eq("user_id", user.id).then(({ data, error }) => {
      if (!active) return;
      if (!error && data) setIds(data.map((row) => String((row as { site_id: unknown }).site_id)));
      setReady(true);
    });
    return () => { active = false; };
  }, [user]);

  const toggle = useCallback(async (siteId: string) => {
    const removing = ids.includes(siteId);
    const next = removing ? ids.filter((id) => id !== siteId) : [...ids, siteId];
    setIds(next);
    if (!user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      await queryClient.invalidateQueries({ queryKey: ["public", "favorites"] });
      return !removing;
    }
    const query = removing
      ? db.from("favorites").delete().eq("user_id", user.id).eq("site_id", siteId)
      : db.from("favorites").insert({ user_id: user.id, site_id: siteId });
    const { error } = await query;
    if (error) {
      setIds(ids);
      toast.error(error.message);
      return removing;
    }
    await queryClient.invalidateQueries({ queryKey: ["public", "favorites"] });
    return !removing;
  }, [ids, queryClient, user]);

  const value = useMemo(() => ({ ids, ready, toggle, has: (siteId: string) => ids.includes(siteId) }), [ids, ready, toggle]);
  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() { return useContext(FavoritesContext); }
