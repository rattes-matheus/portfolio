import Image from "next/image";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import headingStyles from "@/components/ui/editorial-heading.module.css";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { certifications } from "@/data/certifications";
import { CertificationsCarousel } from "./certifications-carousel";
import styles from "./certifications.module.css";

export function Certifications({ className }: { className: string }) {
  if (!certifications.length) return null;

  return (
    <Section
      id="certificacoes"
      aria-labelledby="certificacoes-titulo"
      className={`${className} ${styles.section}`}
    >
      <div className={styles.ornaments} aria-hidden="true">
        <Image
          className={styles.stamp}
          src="/illustrations/Selo Vintage de Credencial Verificada.png"
          alt=""
          width={1536}
          height={1024}
          sizes="(min-width: 64rem) 240px, 140px"
        />
        <Image
          className={styles.handwriting}
          src="/illustrations/Continue aprendendo.png"
          alt=""
          width={2172}
          height={724}
          sizes="(min-width: 64rem) 240px, 140px"
        />
        <span className={styles.topCorners} />
        <span className={styles.sideRules} />
        <span className={styles.bottomCorners} />
        <span className={styles.barcodeRule} />
        <span className={styles.handwritingRule} />
      </div>
      <Container className={styles.introContainer}>
        <ScrollReveal
          as="header"
          className={`${headingStyles.intro} ${styles.intro}`}
          distance={10}
        >
          <div>
            <h2 id="certificacoes-titulo" className={headingStyles.title}>
              Certificações<span>.</span>
            </h2>
            <p>Conhecimentos, conquistas e aprendizado contínuo.</p>
          </div>
          <div className={styles.decoration} aria-hidden="true" />
        </ScrollReveal>
      </Container>
      <ScrollReveal
        className={styles.carousel}
        direction="fade"
        distance={0}
        delay={100}
      >
        <CertificationsCarousel certifications={certifications} />
      </ScrollReveal>
    </Section>
  );
}
