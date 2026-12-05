import type { ReactNode } from "react";

export function PreferenceSwitch({
  label,
  checked,
  disabled,
  onToggle,
  first,
  second,
}: {
  label: string;
  checked: boolean;
  disabled?: boolean;
  onToggle: () => void;
  first: ReactNode;
  second: ReactNode;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-label={label}
      aria-checked={checked}
      disabled={disabled}
      onClick={onToggle}
      className="inline-flex min-h-11 w-20 cursor-pointer items-center justify-center rounded-full disabled:cursor-default"
    >
      <span
        aria-hidden="true"
        className="relative isolate grid h-10 w-full grid-cols-2 place-items-center gap-2 rounded-full border border-focus bg-primary text-on-primary shadow-paper"
      >
        <span
          className={`absolute inset-s-0.5 -z-10 size-8 rounded-full bg-background motion-safe:transition-transform ${checked ? "translate-x-[2.625rem]" : ""}`}
        />
        {first}
        {second}
      </span>
    </button>
  );
}
