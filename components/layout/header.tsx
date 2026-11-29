import { ThemeToggle } from "@/components/ui/theme-toggle";
import { HeaderNavigation } from "./header-navigation";

export function Header() {
  return (
    <header className="mx-auto mt-3 grid w-full max-w-7xl grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center px-gutter sm:mt-5">
      <HeaderNavigation />
      <div className="col-start-3 row-start-1 justify-self-end">
        <ThemeToggle />
      </div>
    </header>
  );
}
