import type { ReactNode } from "react";

export function SectionHeading({
  level = 2,
  id,
  title,
  label,
  description,
  className = "",
}: {
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  id?: string;
  title: ReactNode;
  label?: ReactNode;
  description?: ReactNode;
  className?: string;
}) {
  const Heading = `h${level}` as const;
  const scale =
    level === 1
      ? "text-display"
      : level === 2
        ? "text-heading"
        : "text-subheading";

  return (
    <div className={className}>
      {label && (
        <p className="mb-2 font-mono text-caption text-secondary">{label}</p>
      )}
      <Heading id={id} className={`font-editorial wrap-break-word ${scale}`}>
        {title}
      </Heading>
      {description && (
        <p className="mt-2 max-w-reading text-body text-secondary">
          {description}
        </p>
      )}
    </div>
  );
}
