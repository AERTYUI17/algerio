import { useTranslation } from "react-i18next";
import { BriefcaseBusiness, Cpu, GraduationCap, HeartPulse, Landmark, LayoutGrid, Map, Newspaper, ShoppingBag } from "lucide-react";
import { CATEGORY_RAIL } from "@/lib/catalog";
import { cn } from "@/lib/utils";

const icons = { LayoutGrid, Newspaper, BriefcaseBusiness, ShoppingBag, GraduationCap, HeartPulse, Landmark, Cpu, Map };

export default function CategoryRail({ value, onChange }: { value: string; onChange: (category: string) => void }) {
  const { t, i18n } = useTranslation();
  return (
    <div className="border-b border-border bg-background">
      <div className="mx-auto max-w-[1280px] overflow-x-auto px-4 sm:px-6 lg:px-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex min-w-max items-stretch gap-6 py-3 sm:justify-between sm:gap-3">
          {CATEGORY_RAIL.map((category) => {
            const Icon = icons[category.icon];
            const active = value === category.slug;
            return (
              <button key={category.key} type="button" onClick={() => onChange(category.slug)} className={cn("group flex min-w-16 flex-col items-center gap-1.5 border-b-2 px-1 pb-2 pt-1 text-muted-foreground transition-colors duration-200 hover:text-foreground", active ? "border-primary text-primary" : "border-transparent")} aria-pressed={active}>
                <Icon className="h-5 w-5" strokeWidth={1.5} />
                <span className="text-xs font-semibold">{t(`categories.${category.key}`)}</span>
                <span className="font-arabic text-[10px] leading-none opacity-75">{i18n.t(`categories.${category.key}`, { lng: "ar" })}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
