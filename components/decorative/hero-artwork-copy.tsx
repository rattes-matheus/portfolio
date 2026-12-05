import type { Dictionary } from "@/i18n/pt-BR";

export function HeroArtworkCopy({
  kind,
  source,
  className,
  copy,
}: {
  kind: "note" | "terminal";
  source: string;
  className: string;
  copy: Dictionary["hero"]["artwork"];
}) {
  if (kind === "note") {
    return (
      <svg className={className} viewBox="0 0 450 400" aria-hidden="true">
        <image href={source} width={450} height={400} />
        <g
          fill="#222415"
          fontFamily="var(--font-geist-mono)"
          fontWeight={500}
          fontSize={28}
        >
          {copy.note.map((line, index) => {
            const y = [84, 139, 189, 244, 299][index];
            return (
              <g key={line}>
                <svg
                  x={69}
                  y={y - 3}
                  width={326}
                  height={33}
                  viewBox="69 47 326 33"
                  overflow="hidden"
                >
                  <image href={source} width={450} height={400} />
                </svg>
                <text x={72} y={y + 24}>{`> ${line}`}</text>
              </g>
            );
          })}
        </g>
      </svg>
    );
  }

  return (
    <svg className={className} viewBox="0 0 424 400" aria-hidden="true">
      <image href={source} width={424} height={400} />
      <svg
        x={54}
        y={153}
        width={206}
        height={126}
        viewBox="265 153 109 126"
        preserveAspectRatio="none"
        overflow="hidden"
      >
        <image href={source} width={424} height={400} />
      </svg>
      <text fill="#b9ca65" fontFamily="var(--font-geist-mono)" fontSize={16}>
        <tspan x={58} y={170}>{`$ cat ${copy.interestsFile}`}</tspan>
        {copy.terminal.map((line, index) => (
          <tspan key={line} x={58} y={191 + index * 21}>{`> ${line}`}</tspan>
        ))}
      </text>
    </svg>
  );
}
