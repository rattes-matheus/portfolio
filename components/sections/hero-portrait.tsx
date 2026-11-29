import { ImageIcon } from "lucide-react";

export function HeroPortrait() {
  return (
    <div className="mx-auto w-full max-w-80 lg:max-w-96">
      <div className="rounded-paper border border-border bg-surface p-3 pb-9 shadow-paper sm:p-4 sm:pb-11">
        <div
          role="img"
          aria-label="Espaço reservado para o retrato de Matheus Rattes"
          className="grid aspect-[4/5] place-items-center border border-border bg-background text-secondary"
        >
          <ImageIcon aria-hidden="true" className="size-10" strokeWidth={1} />
        </div>
      </div>
    </div>
  );
}
