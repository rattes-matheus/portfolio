import Image from "next/image";
import { useLanguage } from "@/components/providers/language-provider";
import type { Certification } from "@/data/certifications";
import { interpolate } from "@/i18n/locale";
import styles from "./certifications.module.css";

const textBands = [
  { y: 94, height: 22, sourceY: 65 },
  { y: 139, height: 37, sourceY: 40 },
  { y: 316, height: 17, sourceY: 343 },
];

export function CertificatePreview({
  entry,
  fullSize = false,
}: {
  entry: Certification;
  fullSize?: boolean;
}) {
  const { locale, messages } = useLanguage();
  const copy = messages.certifications;
  const alt = fullSize
    ? interpolate(copy.previewAlt, { name: entry.name })
    : "";

  if (locale === "en" && entry.placeholder) {
    return (
      <svg
        viewBox="0 0 600 400"
        className={fullSize ? styles.original : styles.localizedCertificate}
        width={1200}
        height={800}
        role={fullSize ? "img" : undefined}
        aria-label={alt || undefined}
        aria-hidden={!fullSize || undefined}
      >
        <image href={entry.image} width={600} height={400} />
        {/* Reuse blank areas of the same paper to replace the three printed labels. */}
        {textBands.map(({ y, height, sourceY }) => (
          <svg
            key={y}
            x={56}
            y={y}
            width={488}
            height={height}
            viewBox={`56 ${sourceY} 488 ${height}`}
            overflow="hidden"
          >
            <image href={entry.image} width={600} height={400} />
          </svg>
        ))}
        <g textAnchor="middle" fontFamily="Georgia, serif">
          <text x={300} y={112} fontSize={17} letterSpacing={3} fill="#6c7646">
            {copy.label.toUpperCase()}
          </text>
          <text
            x={300}
            y={169}
            fontSize={30}
            fontWeight={700}
            fontStyle="italic"
            fill="#303722"
          >
            {entry.name}
          </text>
          <text x={300} y={328} fontSize={11} fill="#6c7646">
            {copy.sample.toUpperCase()}
          </text>
        </g>
      </svg>
    );
  }

  return fullSize ? (
    <Image
      src={entry.image}
      alt={alt}
      width={1200}
      height={800}
      unoptimized
      className={styles.original}
    />
  ) : (
    <Image src={entry.image} alt="" fill unoptimized draggable={false} />
  );
}
