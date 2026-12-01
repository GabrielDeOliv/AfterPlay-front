import { Asterisk, Search, UserRound } from "lucide-react";
import { Link, NavLink } from "react-router";

export function Header({ onSearch }: { onSearch: () => void }) {
  return (
    <header className="flex h-[78px] items-center justify-between border-b md:h-[94px]">
      <div>
        <Link
          to="/"
          className="flex items-center gap-[7px] font-editorial text-[29px] font-semibold md:gap-2.5 md:text-4xl"
        >
          <Asterisk aria-hidden strokeWidth={1.6} className="size-6 text-primary md:size-[30px]" />
          AfterPlay
        </Link>
        <p className="mt-0.5 ml-8 text-[8px] text-muted-foreground md:ml-[41px] md:text-[10px]">
          JOGOS QUE FICAM COM VOCÊ.
        </p>
      </div>
      <nav aria-label="Navegação principal" className="flex items-center gap-1.5 md:gap-6">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `hidden text-xs transition-colors hover:text-foreground md:inline ${isActive ? "text-primary" : "text-muted-foreground"}`
          }
        >
          Descobrir
        </NavLink>
        <button
          type="button"
          className="hidden cursor-pointer text-xs text-muted-foreground transition-colors hover:text-foreground md:inline"
        >
          Meu diário
        </button>
        <span aria-hidden className="hidden h-5 border-l md:block" />
        <button
          type="button"
          aria-label="Buscar jogos"
          title="Buscar jogos"
          onClick={onSearch}
          className="grid size-9 cursor-pointer place-items-center rounded-md transition-colors hover:bg-accent"
        >
          <Search aria-hidden className="size-[18px]" />
        </button>
        <button
          type="button"
          aria-label="Meu perfil"
          title="Meu perfil"
          className="grid size-8 cursor-pointer place-items-center rounded-full border transition-colors hover:bg-accent"
        >
          <UserRound aria-hidden className="size-4" />
        </button>
      </nav>
    </header>
  );
}
