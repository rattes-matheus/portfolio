"use client";

import { useLanguage } from "@/components/providers/language-provider";
import { Download } from "lucide-react";
import Image from "next/image";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { ButtonLink } from "@/components/ui/button-link";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { about } from "@/data/portfolio";
import styles from "./about.module.css";

function JavaEditor() {
  return (
    <ScrollReveal
      as="figure"
      className={styles.figure}
      direction="right"
      delay={200}
      distance={16}
    >
      <div className={styles.stack}>
        <div className={styles.editor}>
          <div className={styles.editorBar}>
            <span className={styles.lights} aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            About.java
          </div>
          <pre className={styles.code} lang="en">
            <code>
              <span className={styles.keyword}>public class</span>
              {" AboutMe {\n\n"}
              {"    String name =\n        "}
              <span className={styles.string}>&quot;Matheus&quot;</span>
              {";\n\n    String[] interests = {\n        "}
              <span className={styles.string}>&quot;Research&quot;</span>
              {",\n        "}
              <span className={styles.string}>&quot;Security&quot;</span>
              {",\n        "}
              <span className={styles.string}>&quot;Development&quot;</span>
              {"\n    };\n\n    "}
              <span className={styles.keyword}>boolean</span>
              {" curious = "}
              <span className={styles.keyword}>true</span>
              {";\n}"}
            </code>
            <span className={styles.cursor} aria-hidden="true" />
          </pre>
        </div>
      </div>
    </ScrollReveal>
  );
}

export function About({ className }: { className: string }) {
  const {
    messages: { about: copy },
  } = useLanguage();
  return (
    <Section
      id="sobre"
      aria-labelledby="sobre-titulo"
      className={`${className} flex min-h-dvh items-center lg:pt-28! lg:pb-6!`}
    >
      <Container className="max-w-[120rem]!">
        <ScrollReveal
          className={`paper-texture ${styles.panel}`}
          duration={750}
          threshold={0.05}
        >
          <ScrollReveal
            as="header"
            className={styles.chapter}
            direction="fade"
            delay={100}
          >
            <span>{copy.chapter}</span>
          </ScrollReveal>
          <div className={styles.content}>
            <div className={styles.intro}>
              <ScrollReveal
                as="h2"
                id="sobre-titulo"
                className={styles.title}
                delay={300}
              >
                {copy.titleFirst}
                <br />
                <em>{copy.titleLast}</em>
                <span className={styles.dot} aria-hidden="true" />
              </ScrollReveal>
              <div className={styles.description}>
                {copy.paragraphs.map((paragraph, index) => (
                  <ScrollReveal
                    as="p"
                    key={index}
                    direction="fade"
                    delay={400 + index * 100}
                  >
                    {paragraph}
                  </ScrollReveal>
                ))}
              </div>
              <ScrollReveal
                className={styles.resume}
                direction="fade"
                delay={400 + copy.paragraphs.length * 100}
              >
                <ButtonLink
                  size="sm"
                  href={`/certifications/${about.resumeFileName}`}
                  download={about.resumeFileName}
                >
                  {copy.resume}{" "}
                  <Download size={15} aria-hidden="true" className="shrink-0" />
                </ButtonLink>
              </ScrollReveal>
            </div>
            <JavaEditor />
          </div>
          <ScrollReveal
            className={styles.ornament}
            aria-hidden="true"
            delay={500 + copy.paragraphs.length * 100}
          >
            <Image
              src="/illustrations/tux.png"
              alt=""
              width={1536}
              height={1024}
              sizes="(max-width: 767px) 72px, 144px"
              className={styles.chip}
            />
          </ScrollReveal>
        </ScrollReveal>
      </Container>
    </Section>
  );
}
