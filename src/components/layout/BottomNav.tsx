import { BookOpen, Compass, Search, UserRound, type LucideIcon } from "lucide-react";
import { NavLink } from "react-router";

const itemClass =
  "flex cursor-pointer flex-col items-center gap-1.5 px-4 text-[10px] transition-colors hover:text-primary";

const upcomingItems: { label: string; icon: LucideIcon }[] = [
  { label: "Diário", icon: BookOpen },
  { label: "Perfil", icon: UserRound },
];

export function BottomNav({ onSearch }: { onSearch: () => void }) {
  return (
    <nav
      aria-label="Navegação inferior"
      className="fixed inset-x-0 bottom-0 z-30 flex justify-around border-t bg-background px-3 pt-2.5 pb-[max(12px,env(safe-area-inset-bottom))] md:hidden"
    >
      <NavLink
        to="/"
        end
        className={({ isActive }) =>
          `${itemClass} ${isActive ? "text-primary" : "text-muted-foreground"}`
        }
      >
        <Compass aria-hidden strokeWidth={1.5} className="size-[19px]" />
        Descobrir
      </NavLink>
      <button type="button" onClick={onSearch} className={`${itemClass} text-muted-foreground`}>
        <Search aria-hidden strokeWidth={1.5} className="size-[19px]" />
        Buscar
      </button>
      {upcomingItems.map(({ label, icon: Icon }) => (
        <button key={label} type="button" className={`${itemClass} text-muted-foreground`}>
          <Icon aria-hidden strokeWidth={1.5} className="size-[19px]" />
          {label}
        </button>
      ))}
    </nav>
  );
}
