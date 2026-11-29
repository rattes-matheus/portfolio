import { ArrowUpRight, MapPin } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { ButtonLink } from "@/components/ui/button-link";
import { introduction } from "@/data/portfolio";
import { HeroPortrait } from "./hero-portrait";

export function Hero() {
  return (
    <Section
      aria-labelledby="apresentacao"
      className="grid flex-auto items-center"
    >
      <Container className="grid max-w-7xl! gap-6 lg:grid-cols-2 lg:grid-rows-[1fr_auto_auto_1fr_auto] lg:gap-x-10 xl:gap-x-16">
        <div className="min-w-0 lg:col-start-1 lg:row-start-2 lg:-translate-x-36">
          <p className="flex items-center gap-2 font-mono text-base text-secondary ">
            <span aria-hidden="true" className="size-2 shrink-0 bg-primary" />
            {introduction.label}
          </p>
          <h1
            id="apresentacao"
            className="mt-4 max-w-[9ch] font-editorial text-[clamp(3rem,2rem+6vw,9rem)] leading-[0.88] font-semibold tracking-tight italic"
          >
            {introduction.name}
            <span className="text-primary">.</span>
          </h1>
          <p className="mt-5 max-w-[32ch] font-editorial text-heading font-normal italic ">
            {introduction.subtitle}
          </p>
        </div>

        <div className="min-w-0 lg:col-start-2 lg:row-span-4 lg:row-start-1 lg:self-center lg:translate-x-24">
          <HeroPortrait />
        </div>

        <div className="min-w-0 lg:col-start-1 lg:row-start-3 lg:-translate-x-36 lg:w-[650px]">
          <p className="max-w-reading font-mono text-lg text-secondary">
            {introduction.description}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3 font-mono">
            <Button disabled aria-describedby="projetos-status" size="lg">
              {introduction.projectsLabel}
            </Button>
            <ButtonLink href={introduction.githubUrl} variant="secondary" size="lg">
              GitHub <ArrowUpRight aria-hidden="true" size={16} />
            </ButtonLink>
          </div>
          <p
            id="projetos-status"
            className="mt-2 font-mono text-caption text-secondary"
          >
            Projetos em breve.
          </p>
        </div>

        <p className="flex items-center gap-2 font-mono text-caption text-secondary lg:col-start-2 lg:row-start-5 lg:justify-center lg:translate-x-24">
          <MapPin aria-hidden="true" size={16} /> {introduction.location}
        </p>
      </Container>
    </Section>
  );
}
