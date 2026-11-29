import Link from "next/link";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Container } from "./container";
import { HeaderNavigation } from "./header-navigation";

export function Header() {
  return (
    <header className="border-b border-border">
      <Container className="grid grid-cols-[auto_1fr_auto] items-center gap-x-2 gap-y-3 py-3 sm:gap-x-4">
        <Link
          href="/"
          aria-label="Matheus Rattes — Início"
          className="col-start-1 row-start-1 inline-flex min-h-11 min-w-11 items-center font-editorial text-subheading"
        >
          MR<span className="text-primary">.</span>
        </Link>
        <HeaderNavigation />
        <div className="col-start-3 row-start-1">
          <ThemeToggle compact />
        </div>
      </Container>
    </header>
  );
}
