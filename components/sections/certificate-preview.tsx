import Image from "next/image";
import { useLanguage } from "@/components/providers/language-provider";
import type { Certification } from "@/data/certifications";
import { interpolate } from "@/i18n/locale";
import styles from "./certifications.module.css";

export function CertificatePreview({
  entry,
  fullSize = false,
}: {
  entry: Certification;
  fullSize?: boolean;
}) {
  const { messages } = useLanguage();
  const src = `/certifications/${entry.id}.webp`;

  return fullSize ? (
    <Image
      src={src}
      alt={interpolate(messages.certifications.previewAlt, {
        name: entry.name,
      })}
      width={entry.width}
      height={entry.height}
      className={styles.original}
    />
  ) : (
    <Image src={src} alt="" fill draggable={false} />
  );
}
