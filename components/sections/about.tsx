import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { NavigationLink } from "@/components/ui/navigation-link";
import { about } from "@/data/portfolio";
import styles from "./about.module.css";

function JavaEditor() {
  return (
    <figure className={styles.figure}>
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
      <figcaption className={styles.caption}>FIG. 01 — SOURCE CODE</figcaption>
    </figure>
  );
}

export function About({ className }: { className: string }) {
  return (
    <Section id="sobre" aria-labelledby="sobre-titulo" 
      className={`${className} flex min-h-[calc(120dvh-var(--site-header-offset))] items-center py-6!`}
    >
      <Container className="max-w-[120rem]!">
        <div className={`paper-texture ${styles.panel}`}>
          <header className={styles.chapter}>
            <span>01 / SOBRE MIM</span>
            <span lang="en">ABOUT ME</span>
          </header>
          <div className={styles.content}>
            <div className={styles.intro}>
              <p className={styles.eyebrow}>PRAZER, MATHEUS.</p>
              <h2 id="sobre-titulo" className={styles.title}>
                Entender para
                <br />
                <em>construir.</em>
                <span className={styles.dot} aria-hidden="true" />
              </h2>
              <div className={styles.description}>
                {about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className={styles.resume}>
                {about.resumeHref ? (
                  <NavigationLink href={about.resumeHref}>
                    Currículo <ArrowUpRight size={14} aria-hidden="true" />
                  </NavigationLink>
                ) : (
                  <span>Currículo em breve</span>
                )}
              </div>
            </div>
            <JavaEditor />
          </div>
          <div className={styles.ornament} aria-hidden="true">
            <Image
              src="/illustrations/Ícone de Microchip Verde Oliva.png"
              alt=""
              width={1536}
              height={1024}
              sizes="(max-width: 767px) 72px, 144px"
              className={styles.chip}
            />
            <span>0x0002</span>
          </div>
        </div>
      </Container>
    </Section>
  );
}
