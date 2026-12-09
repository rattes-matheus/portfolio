import type { ReactNode } from "react";
import styles from "./preference-switch.module.css";

export function PreferenceSwitch({
  label,
  checked,
  disabled,
  compact,
  onToggle,
  first,
  second,
}: {
  label: string;
  checked: boolean;
  disabled?: boolean;
  compact?: "language" | "theme";
  onToggle: () => void;
  first: ReactNode;
  second: ReactNode;
}) {
  if (compact) {
    return (
      <button
        type="button"
        role="switch"
        aria-label={label}
        aria-checked={checked}
        disabled={disabled}
        className={styles.compact}
        onClick={(event) => {
          if (
            window.matchMedia("(prefers-reduced-motion: no-preference)").matches
          ) {
            Array.from(event.currentTarget.children).forEach((face, index) => {
              const wasVisible = index === Number(checked);
              const direction = index === 0 ? -1 : 1;
              const offset =
                compact === "language"
                  ? `translateY(${direction * 5}px)`
                  : `rotate(${direction * 14}deg)`;
              const { opacity, transform } = getComputedStyle(face);
              const start = {
                opacity,
                transform:
                  !wasVisible && transform === "none" ? offset : transform,
              };
              face.getAnimations().forEach((animation) => animation.cancel());
              face.animate(
                [
                  start,
                  {
                    opacity: wasVisible ? 0 : 1,
                    transform: wasVisible ? offset : "none",
                  },
                ],
                {
                  duration: 240,
                  easing: "ease-out",
                },
              );
            });
          }
          onToggle();
        }}
      >
        <span className={styles.face} aria-hidden="true">
          {first}
        </span>
        <span className={styles.face} aria-hidden="true">
          {second}
        </span>
      </button>
    );
  }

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
