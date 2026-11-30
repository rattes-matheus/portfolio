import { ArrowRight, CalendarDays } from "lucide-react";
import Image from "next/image";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { DetailDialog } from "@/components/ui/detail-dialog";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import {
  academicEducation,
  scientificExperience,
  type EducationEntry,
} from "@/data/education";
import styles from "./education.module.css";

function Illustration({ src }: { src?: string }) {
  return (
    <span className={styles.illustration} aria-hidden="true">
      {src ? (
        <Image src={src} alt="" fill sizes="(max-width: 40rem) 110px, 224px" />
      ) : (
        <span className={styles.placeholder} />
      )}
    </span>
  );
}

function EducationCard({
  entry,
  academic = false,
}: {
  entry: EducationEntry;
  academic?: boolean;
}) {
  const title = entry.institution
    ? `${entry.title} – ${entry.institution}`
    : entry.title;

  return (
    <DetailDialog
      label={entry.label}
      title={entry.title}
      description={entry.description}
      metadata={
        <p className={styles.modalMeta}>
          {[entry.institution, entry.subtitle, entry.period]
            .filter(Boolean)
            .join(" · ")}
        </p>
      }
      triggerClassName={`${styles.card} ${academic ? styles.academic : ""}`}
      trigger={
        <>
          <span className={styles.cardCopy}>
            <span className={styles.cardLabel}>{entry.label}</span>
            <span className={styles.cardTitle}>{title}</span>
            <span className={styles.subtitle}>
              {entry.subtitle}
              {!academic && ` · ${entry.period}`}
            </span>
            {academic && (
              <span className={styles.period}>
                <CalendarDays size={20} aria-hidden="true" />
                {entry.period}
              </span>
            )}
            {entry.summary && (
              <span className={styles.summary}>{entry.summary}</span>
            )}
          </span>
          <span className={styles.cardArt}>
            <Illustration src={entry.image} />
          </span>
          <span className={styles.action} aria-hidden="true">
            {academic ? "Ler mais" : "Explorar"} <ArrowRight size={23} />
          </span>
        </>
      }
    >
      <dl className={styles.details}>
        <div>
          <dt>Áreas de conhecimento</dt>
          <dd>{entry.areas.join(" · ")}</dd>
        </div>
        <div>
          <dt>Tecnologias relacionadas</dt>
          <dd>{entry.technologies.join(" · ")}</dd>
        </div>
      </dl>
      <div className={styles.modalArt}>
        <Illustration src={entry.image} />
      </div>
    </DetailDialog>
  );
}

export function Education({ className }: { className: string }) {
  return (
    <Section
      id="formacao"
      aria-labelledby="formacao-titulo"
      className={`${className} ${styles.section}`}
    >
      <Container className={styles.container}>
        <ScrollReveal className={styles.chapter} direction="fade">
          <span>Formação</span>
        </ScrollReveal>
        <ScrollReveal as="header" className={styles.intro} delay={75}>
          <h2 id="formacao-titulo" className={styles.title}>
            Formação<span>.</span>
          </h2>
          <p>Conhecimento, habilidades e constante evolução.</p>
        </ScrollReveal>

        <div className={styles.timeline}>
          <ScrollReveal
            className={styles.rail}
            aria-hidden="true"
            direction="fade"
            delay={120}
          />
          <ScrollReveal delay={175}>
            <EducationCard entry={academicEducation} academic />
          </ScrollReveal>
          <ScrollReveal className={styles.chapter} direction="fade" delay={235}>
            <h3>Experiência científica</h3>
          </ScrollReveal>
          <div className={styles.research}>
            {scientificExperience.map((entry, index) => (
              <ScrollReveal key={entry.id} delay={300 + index * 85}>
                <EducationCard entry={entry} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
