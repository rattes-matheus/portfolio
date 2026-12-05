"use client";

import { useLanguage } from "@/components/providers/language-provider";
import { FileText } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ButtonLink } from "@/components/ui/button-link";
import { Divider } from "@/components/ui/divider";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { ThemeToggle } from "@/components/ui/theme-toggle";

const palette = [
  { token: "background", swatch: "bg-background" },
  { token: "surface", swatch: "bg-surface" },
  { token: "foreground", swatch: "bg-foreground" },
  { token: "primary", swatch: "bg-primary" },
  { token: "accent", swatch: "bg-accent" },
  { token: "border", swatch: "bg-border" },
] as const;

function ThemeSample({ theme }: { theme: "light" | "dark" }) {
  const {
    messages: { design: copy },
  } = useLanguage();
  const title = copy[theme];
  const headingId = `theme-${theme}`;

  return (
    <section aria-labelledby={headingId} className={`${theme} min-w-0`}>
      <div className="paper-texture h-full rounded-paper border border-border bg-background text-foreground shadow-paper">
        <SectionHeading
          id={headingId}
          title={title}
          className="px-panel py-5"
        />
        <Divider decorative />

        <div className="grid gap-6 p-panel">
          <div>
            <h3 className="mb-3 font-mono text-caption text-secondary">
              {copy.palette}
            </h3>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {palette.map(({ token, swatch }) => (
                <li key={token}>
                  <div
                    aria-hidden="true"
                    className={`h-10 rounded-paper border border-border ${swatch}`}
                  />
                  <span className="text-caption">{copy.colors[token]}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-paper border border-border bg-surface p-panel">
            <SectionHeading
              level={3}
              label={copy.typography}
              title={copy.archive}
              description={copy.archiveDescription}
            />
            <ul
              aria-label={copy.categories}
              className="mt-4 flex flex-wrap gap-2"
            >
              <li>
                <Badge>TypeScript</Badge>
              </li>
              <li>
                <Badge variant="outline">Interface</Badge>
              </li>
              <li>
                <Badge variant="accent">{copy.featured}</Badge>
              </li>
            </ul>
          </div>

          <Divider variant="editorial" />

          <div>
            <SectionHeading level={3} title={copy.buttons} />
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <Button size="sm" leadingIcon={<FileText size={16} />}>
                {copy.primary}
              </Button>
              <Button variant="secondary">{copy.secondary}</Button>
              <Button
                variant="ghost"
                size="lg"
                trailingIcon={<FileText size={16} />}
              >
                Ghost
              </Button>
              <Button disabled>{copy.unavailable}</Button>
            </div>
          </div>

          <div>
            <SectionHeading level={3} title={copy.links} />
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <ButtonLink href="#comparacao">{copy.compare}</ButtonLink>
              <TextLink href={`#${headingId}`}>{copy.top}</TextLink>
              <TextLink
                href="https://nextjs.org/docs"
                icon={<FileText size={16} />}
              >
                {copy.docs}
              </TextLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function DesignSystemPage() {
  const {
    messages: { design: copy, projects },
  } = useLanguage();
  return (
    <>
      <Container className="pt-section">
        <SectionHeading
          level={1}
          label="Matheus Rattes"
          title="Design system"
          description={copy.description}
        />
        <div className="mt-6">
          <ThemeToggle />
        </div>
      </Container>

      <Section id="comparacao" aria-label={copy.comparison}>
        <Container className="grid gap-6 lg:grid-cols-2">
          <ThemeSample theme="light" />
          <ThemeSample theme="dark" />
        </Container>
      </Section>

      <Section
        id="grid-responsivo"
        aria-labelledby="titulo-grid"
        className="pt-0"
      >
        <Container>
          <SectionHeading
            id="titulo-grid"
            title={copy.grid}
            description={copy.gridDescription}
          />

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
            <div className="rounded-paper border border-border bg-surface p-panel">
              <h3 className="font-editorial text-subheading">
                {projects.title}
              </h3>
              <p className="mt-2 text-body text-secondary">
                {copy.projectsDescription}
              </p>
            </div>
            <div className="rounded-paper border border-border bg-surface p-panel">
              <h3 className="font-editorial text-subheading">{copy.notes}</h3>
              <p className="mt-2 text-body text-secondary">
                {copy.notesDescription}
              </p>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
