import { ImageIcon } from "lucide-react";

export function HeroPortrait() {
  return (
    <div className="mx-auto w-full max-w-80 px-2 py-2 lg:max-w-none lg:px-7 lg:py-6">
      <div className="mx-auto max-w-[30rem] rotate-2 rounded-[1px] border border-border bg-surface p-3 pb-9 shadow-paper sm:p-4 sm:pb-11 lg:rotate-5 lg:pb-14">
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
