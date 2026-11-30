import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { technologies } from "@/data/technologies";
import styles from "./technology-stack.module.css";

export function TechnologyStack({
  headingClassName,
}: {
  headingClassName: string;
}) {
  return (
    <section className={styles.stack} aria-labelledby="tecnologias-titulo">
      <ScrollReveal className={headingClassName} direction="fade" delay={105}>
        <h3 id="tecnologias-titulo">Linguagens &amp; Tecnologias</h3>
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
              <span>languages.txt</span>
            </div>
            <div className={styles.fileBody}>
              <p className={styles.comment} lang="en">
                # Programming languages &amp; technologies
              </p>
              <ul className={styles.list}>
                {technologies.map(({ id, name, description, icon }, index) => (
                  <li key={id}>
                    <ScrollReveal delay={250 + index * 55} distance={7}>
                      <div className={styles.technology}>
                        <svg
                          className={styles.icon}
                          aria-hidden="true"
                          viewBox="0 0 32 32"
                        >
                          <text x="16" y="16" dy=".35em" textAnchor="middle">
                            {icon}
                          </text>
                        </svg>
                        <div>
                          <p className={styles.name}>{name}</p>
                          <p className={styles.description}>{description}</p>
                        </div>
                      </div>
                    </ScrollReveal>
                  </li>
                ))}
              </ul>
              <p className={styles.prompt} lang="en">
                &gt; always_learning<span className={styles.cursor}>_</span>
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
      <p className={styles.caption} lang="en">
        01 / KNOWLEDGE STACK
      </p>
    </section>
  );
}
