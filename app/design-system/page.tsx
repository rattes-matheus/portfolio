import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "Design system | Matheus Rattes",
  robots: { index: false },
};

const palette = [
  { label: "Fundo", token: "background", swatch: "bg-background" },
  { label: "Superfície", token: "surface", swatch: "bg-surface" },
  { label: "Texto", token: "foreground", swatch: "bg-foreground" },
  { label: "Primária", token: "primary", swatch: "bg-primary" },
  { label: "Destaque", token: "accent", swatch: "bg-accent" },
  { label: "Borda", token: "border", swatch: "bg-border" },
] as const;

function ThemeSample({ theme }: { theme: "light" | "dark" }) {
  const title = theme === "dark" ? "Tema escuro" : "Tema claro";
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
              Paleta
            </h3>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {palette.map(({ label, token, swatch }) => (
                <li key={token}>
                  <div
                    aria-hidden="true"
                    className={`h-10 rounded-paper border border-border ${swatch}`}
                  />
                  <span className="text-caption">{label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-paper border border-border bg-surface p-panel">
            <SectionHeading
              level={3}
              label="Tipografia"
              title="Arquivo digital"
              description="Um caderno de projetos, ideias e experimentos em computação."
            />
            <ul
              aria-label="Categorias de exemplo"
              className="mt-4 flex flex-wrap gap-2"
            >
              <li>
                <Badge>TypeScript</Badge>
              </li>
              <li>
                <Badge variant="outline">Interface</Badge>
              </li>
              <li>
                <Badge variant="accent">Destaque</Badge>
              </li>
            </ul>
          </div>

          <Divider variant="editorial" />

          <div>
            <SectionHeading level={3} title="Botões de exemplo" />
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <Button size="sm" leadingIcon={<FileText size={16} />}>
                Primário
              </Button>
              <Button variant="secondary">Secundário</Button>
              <Button
                variant="ghost"
                size="lg"
                trailingIcon={<FileText size={16} />}
              >
                Ghost
              </Button>
              <Button disabled>Indisponível</Button>
            </div>
          </div>

          <div>
            <SectionHeading level={3} title="Links" />
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <ButtonLink href="#comparacao">Comparar temas</ButtonLink>
              <TextLink href={`#${headingId}`}>Início da amostra</TextLink>
              <TextLink
                href="https://nextjs.org/docs"
                icon={<FileText size={16} />}
              >
                Documentação do Next.js
              </TextLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function DesignSystemPage() {
  return (
    <>
      <Container className="pt-section">
        <SectionHeading
          level={1}
          label="Matheus Rattes"
          title="Design system"
          description="Amostras de cor, tipografia, textura e componentes nos temas claro e escuro."
        />
        <div className="mt-6">
          <ThemeToggle />
        </div>
      </Container>

      <Section id="comparacao" aria-label="Comparação de temas">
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
            title="Grid responsivo"
            description="Uma coluna em telas estreitas e duas a partir de 768 px."
          />

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
            <div className="rounded-paper border border-border bg-surface p-panel">
              <h3 className="font-editorial text-subheading">Projetos</h3>
              <p className="mt-2 text-body text-secondary">
                Experimentos e trabalhos em desenvolvimento.
              </p>
            </div>
            <div className="rounded-paper border border-border bg-surface p-panel">
              <h3 className="font-editorial text-subheading">Notas</h3>
              <p className="mt-2 text-body text-secondary">
                Registros sobre ferramentas e processos.
              </p>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
