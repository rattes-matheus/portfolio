import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { NavigationLink } from "@/components/ui/navigation-link";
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
          <pre className={styles.code}>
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
  return (
    <Section
      id="sobre"
      aria-labelledby="sobre-titulo"
      className={`${className} flex min-h-dvh items-center pt-28! pb-6!`}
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
            <span>SOBRE MIM</span>
          </ScrollReveal>
          <div className={styles.content}>
            <div className={styles.intro}>
              <ScrollReveal
                as="h2"
                id="sobre-titulo"
                className={styles.title}
                delay={300}
              >
                Apaixonado por
                <br />
                <em>tecnologia</em>
                <span className={styles.dot} aria-hidden="true" />
              </ScrollReveal>
              <div className={styles.description}>
                {about.paragraphs.map((paragraph, index) => (
                  <ScrollReveal
                    as="p"
                    key={paragraph}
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
                delay={400 + about.paragraphs.length * 100}
              >
                {about.resumeHref ? (
                  <NavigationLink href={about.resumeHref}>
                    Currículo <ArrowUpRight size={14} aria-hidden="true" />
                  </NavigationLink>
                ) : (
                  <span>Currículo em breve</span>
                )}
              </ScrollReveal>
            </div>
            <JavaEditor />
          </div>
          <ScrollReveal
            className={styles.ornament}
            aria-hidden="true"
            delay={500 + about.paragraphs.length * 100}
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
