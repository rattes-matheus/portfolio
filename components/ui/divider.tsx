export function Divider({
  variant = "simple",
  decorative = false,
  className = "",
}: {
  variant?: "simple" | "editorial";
  decorative?: boolean;
  className?: string;
}) {
  return (
    <div className={`relative flex min-h-3 items-center ${className}`}>
      <hr
        aria-hidden={decorative || undefined}
        className="w-full border-0 border-t border-border"
      />
      {variant === "editorial" && (
        <span
          aria-hidden="true"
          className="absolute inset-s-1/2 size-2 -translate-x-1/2 rotate-45 bg-focus"
        />
      )}
    </div>
  );
}
