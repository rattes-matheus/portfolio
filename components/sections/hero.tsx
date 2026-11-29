import { ArrowUpRight, MapPin } from "lucide-react";
import {
  HeroCollage,
  HeroPixelMosaic,
} from "@/components/decorative/hero-collage";
import styles from "@/components/decorative/hero-collage.module.css";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { ButtonLink } from "@/components/ui/button-link";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { introduction } from "@/data/portfolio";
import { HeroPortrait } from "./hero-portrait";

export function Hero() {
  return (
    <Section
      id="inicio"
      aria-labelledby="apresentacao"
      className="relative grid min-h-[calc(100dvh-var(--site-header-offset))] items-center overflow-x-clip"
    >
      <HeroPixelMosaic />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[20%] left-[6%] hidden h-[50%] w-6 flex-col items-center gap-2 xl:flex"
      >
        <div className="flex flex-1 flex-col items-center gap-1">
          {[0, 1, 2, 3, 4].map((segment) => (
            <span
              key={segment}
              className="flex flex-1 flex-col items-center gap-1"
            >
              <span className="w-px flex-1 bg-focus/50" />
              {segment < 4 && (
                <span className="size-1 rounded-full bg-focus/65" />
              )}
            </span>
          ))}
        </div>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-8 left-[65%] hidden gap-x-24 font-mono text-base text-primary/80 xl:flex"
      >
        <span>
          01101101 01100001 01110100 01101000 01100101 01110101 01110011
          01010010
        </span>
      </div>
      <Container className="grid max-w-7xl! gap-6 lg:grid-cols-2 lg:grid-rows-[1fr_auto_auto_1fr_auto] lg:gap-x-10 xl:gap-x-16">
        <ScrollReveal className="min-w-0 lg:col-start-1 lg:row-start-2 lg:translate-x-[clamp(-9rem,calc((80rem-100vw)/2),0rem)]">
          <p className="flex items-center gap-2 font-mono text-base text-secondary">
            <span aria-hidden="true" className="size-2 shrink-0 bg-primary" />
            {introduction.label}
          </p>
          <h1
            id="apresentacao"
            className="mt-4 max-w-[9ch] font-editorial text-[clamp(3rem,2rem+6vw,9rem)] leading-[0.88] font-semibold tracking-tight italic"
          >
            {introduction.name}
            <span className={`${styles.cursor} text-primary`}>.</span>
          </h1>
          <p className="mt-5 max-w-[32ch] font-editorial text-heading font-normal italic">
            {introduction.subtitle}
          </p>
        </ScrollReveal>

        <ScrollReveal
          delay={100}
          className="min-w-0 lg:col-start-2 lg:row-span-4 lg:row-start-1 lg:translate-x-[clamp(0rem,calc((100vw-84rem)/2),6rem)] lg:self-center"
        >
          <HeroCollage>
            <HeroPortrait />
          </HeroCollage>
        </ScrollReveal>

        <ScrollReveal
          delay={200}
          className="min-w-0 lg:col-start-1 lg:row-start-3 lg:translate-x-[clamp(-9rem,calc((80rem-100vw)/2),0rem)] min-[100rem]:w-[650px]"
        >
          <p className="max-w-reading font-mono text-lg text-secondary">
            {introduction.description}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3 font-mono">
            <Button disabled aria-describedby="projetos-status" size="lg">
              {introduction.projectsLabel}
            </Button>
            <ButtonLink
              href={introduction.githubUrl}
              variant="secondary"
              size="lg"
            >
              GitHub <ArrowUpRight aria-hidden="true" size={16} />
            </ButtonLink>
          </div>
          <p
            id="projetos-status"
            className="mt-2 font-mono text-caption text-secondary"
          >
            Projetos em breve.
          </p>
        </ScrollReveal>

        <ScrollReveal
          as="p"
          direction="fade"
          delay={300}
          className="flex items-center gap-2 font-mono text-caption text-secondary lg:col-start-2 lg:row-start-5 lg:translate-x-[clamp(0rem,calc((100vw-84rem)/2),6rem)] lg:justify-center"
        >
          <MapPin aria-hidden="true" size={16} /> {introduction.location}
        </ScrollReveal>
      </Container>
    </Section>
  );
}
