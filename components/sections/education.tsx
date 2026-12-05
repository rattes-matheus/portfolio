"use client";

import { useLanguage } from "@/components/providers/language-provider";
import { ArrowRight, CalendarDays, GraduationCap } from "lucide-react";
import Image from "next/image";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { DetailDialog } from "@/components/ui/detail-dialog";
import headingStyles from "@/components/ui/editorial-heading.module.css";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import {
  academicEducation,
  scientificExperience,
  type EducationEntry,
} from "@/data/education";
import styles from "./education.module.css";
import { TechnologyStack } from "./technology-stack";

function Illustration({ src }: { src: string }) {
  return (
    <span className={styles.illustration} aria-hidden="true">
      <Image
        src={src}
        alt=""
        fill
        sizes="(max-width: 40rem) 110px, (max-width: 86rem) 160px, 224px"
      />
    </span>
  );
}

function EducationCircuit() {
  return (
    <ScrollReveal
      className={styles.circuit}
      direction="fade"
      duration={800}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 680 36"
        preserveAspectRatio="none"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          className={styles.circuitTrace}
          vectorEffect="non-scaling-stroke"
          pathLength={100}
          d="M1 34 19 26h66l17 9h108l14-11h320l22-6h114"
        />
        <path
          className={styles.circuitTrace}
          vectorEffect="non-scaling-stroke"
          pathLength={100}
          d="m218 35 14-11m-6 11 14-11m-6 11 14-11"
        />
      </svg>
      <GraduationCap className={styles.circuitCap} strokeWidth={1.5} />
    </ScrollReveal>
  );
}

function EducationCard({
  entry,
  academic = false,
}: {
  entry: EducationEntry;
  academic?: boolean;
}) {
  const {
    messages: { education: copy },
  } = useLanguage();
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
            <span className={styles.cardTitle}>{entry.title}</span>
            <span className={styles.subtitle}>
              {entry.institution && <>{entry.institution} · </>}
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
            {academic ? copy.readMore : copy.explore} <ArrowRight size={23} />
          </span>
        </>
      }
    >
      <dl className={styles.details}>
        <div>
          <dt>{copy.areas}</dt>
          <dd>{entry.areas.join(" · ")}</dd>
        </div>
      </dl>
    </DetailDialog>
  );
}

export function Education({ className }: { className: string }) {
  const {
    messages: { education: copy },
  } = useLanguage();
  return (
    <Section
      id="formacao"
      aria-labelledby="formacao-titulo"
      className={`${className} ${styles.section}`}
    >
      <Container className={styles.container}>
        <div className={styles.introRow}>
          <ScrollReveal
            as="header"
            className={`${styles.intro} ${headingStyles.intro}`}
            delay={75}
          >
            <h2 id="formacao-titulo" className={headingStyles.title}>
              {copy.title}
              <span>.</span>
            </h2>
            <p>{copy.subtitle}</p>
          </ScrollReveal>
          <EducationCircuit />
        </div>

        <div className={styles.columns}>
          <div className={styles.timeline}>
            <ScrollReveal
              className={styles.rail}
              aria-hidden="true"
              direction="fade"
              delay={120}
            />
            <ScrollReveal delay={175}>
              <EducationCard
                entry={{
                  ...academicEducation,
                  ...copy.entries[academicEducation.id],
                }}
                academic
              />
            </ScrollReveal>
            <ScrollReveal
              className={`${styles.chapter} ${styles.researchChapter}`}
              direction="fade"
              delay={235}
            >
              <h3>{copy.research}</h3>
              <span className={styles.chapterTraces} aria-hidden="true" />
            </ScrollReveal>
            <div className={styles.research}>
              {scientificExperience.map((entry, index) => (
                <ScrollReveal key={entry.id} delay={300 + index * 85}>
                  <EducationCard
                    entry={{ ...entry, ...copy.entries[entry.id] }}
                  />
                </ScrollReveal>
              ))}
            </div>
          </div>
          <TechnologyStack headingClassName={styles.chapter} />
        </div>
      </Container>
      <ScrollReveal
        className={styles.mosaic}
        direction="fade"
        aria-hidden="true"
      >
        <Image
          src="/illustrations/Mosaico Pixelado Verde Oliva.png"
          alt=""
          width={1774}
          height={887}
          sizes="160px"
        />
      </ScrollReveal>
    </Section>
  );
}
