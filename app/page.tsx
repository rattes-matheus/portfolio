import { ThemeToggle } from "@/components/ui/theme-toggle";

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
      <div className="h-full rounded-paper border border-border bg-background paper-texture text-foreground shadow-paper">
        <h2
          id={headingId}
          className="border-b border-border px-panel py-5 font-editorial text-heading"
        >
          {title}
        </h2>

        <div className="grid gap-8 p-panel">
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
            <h3 className="mb-3 font-mono text-caption text-secondary">
              Tipografia
            </h3>
            <p className="font-editorial text-heading">Arquivo digital</p>
            <p className="mt-1 font-editorial text-subheading">
              Notas de um terminal
            </p>
            <p className="mt-3 text-body">
              Um caderno de projetos, ideias e experimentos em computação.
            </p>
            <p className="mt-3 font-mono text-caption text-secondary">
              Registro 01 · Índice
            </p>
          </div>

          <div>
            <h3 className="mb-3 font-mono text-caption text-secondary">
              Botões de exemplo
            </h3>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                className="min-h-11 rounded-paper bg-primary px-4 py-2 font-medium text-on-primary hover:bg-primary-hover motion-safe:transition-colors"
              >
                Primário
              </button>
              <button
                type="button"
                className="min-h-11 rounded-paper border border-focus bg-surface px-4 py-2 font-medium text-foreground hover:bg-surface-hover motion-safe:transition-colors"
              >
                Secundário
              </button>
            </div>
          </div>
        </div>

        <p className="border-t border-border px-panel py-3 font-mono text-caption text-secondary">
          Papel texturizado · Superfície lisa
        </p>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main className="mx-auto max-w-content px-gutter py-section">
      <p className="mb-3 font-mono text-caption text-secondary">
        Matheus Rattes
      </p>
      <h1 className="font-editorial text-display">Design system</h1>
      <p className="mt-4 max-w-reading text-body text-secondary">
        Amostras de cor, tipografia e textura nos temas claro e escuro.
      </p>

      <ThemeToggle />

      <div className="mt-section grid gap-6 lg:grid-cols-2">
        <ThemeSample theme="light" />
        <ThemeSample theme="dark" />
      </div>
    </main>
  );
}
