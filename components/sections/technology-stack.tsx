"use client";

import { useLanguage } from "@/components/providers/language-provider";
import Image from "next/image";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { technologies } from "@/data/technologies";
import styles from "./technology-stack.module.css";

export function TechnologyStack({
  headingClassName,
}: {
  headingClassName: string;
}) {
  const {
    messages: { education: copy },
  } = useLanguage();
  return (
    <section className={styles.stack} aria-labelledby="tecnologias-titulo">
      <ScrollReveal className={headingClassName} direction="fade" delay={105}>
        <h3 id="tecnologias-titulo">{copy.languages}</h3>
      </ScrollReveal>
      <div className={styles.paperStack}>
        <ScrollReveal
          className={`paper-texture ${styles.backPaper}`}
          aria-hidden="true"
          delay={135}
          distance={7}
        >
          <span />
        </ScrollReveal>
        <ScrollReveal className={styles.sheet} delay={195}>
          <div className={`paper-texture ${styles.file}`}>
            <div className={styles.fileBar}>
              <span className={styles.lights} aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
              <span>{copy.languagesFile}</span>
            </div>
            <div className={styles.fileBody}>
              <p className={styles.comment}># {copy.languagesComment}</p>
              <ul className={styles.list}>
                {technologies.map(({ id, name, icon }, index) => (
                  <li key={id}>
                    <ScrollReveal delay={250 + index * 55} distance={7}>
                      <div className={styles.technology}>
                        <span className={styles.icon}>
                          <Image src={icon} alt="" width={34} height={34} />
                        </span>
                        <div>
                          <p className={styles.name}>{name}</p>
                          <p className={styles.description}>
                            {copy.technologies[id]}
                          </p>
                        </div>
                      </div>
                    </ScrollReveal>
                  </li>
                ))}
              </ul>
              <p className={styles.prompt}>
                &gt; {copy.languagesPrompt}
                <span className={styles.cursor}>_</span>
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
      <p className={styles.caption}>{copy.languagesCaption}</p>
    </section>
  );
}
