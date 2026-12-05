"use client";

import { useLanguage } from "@/components/providers/language-provider";
import Image from "next/image";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import headingStyles from "@/components/ui/editorial-heading.module.css";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { projects, type Project } from "@/data/projects";
import { ProjectsCarousel } from "./projects-carousel";
import styles from "./projects.module.css";

export function Projects({ className }: { className: string }) {
  const {
    messages: { projects: copy },
  } = useLanguage();
  const localizedProjects = projects.map((project): Project => {
    const entry = copy.entries[project.id];

    return {
      ...project,
      ...entry,
      technologies:
        "docker" in entry
          ? [...project.technologies, entry.docker]
          : project.technologies,
    };
  });
  return (
    <Section
      id="projetos"
      aria-labelledby="projetos-titulo"
      className={`${className} ${styles.section}`}
    >
      <Container className={styles.introContainer}>
        <ScrollReveal
          as="header"
          className={`${styles.intro} ${headingStyles.intro}`}
          distance={10}
        >
          <span className={styles.introDecoration} aria-hidden="true">
            <Image
              src="/illustrations/Disquetes Retrô Verde-Oliva.png"
              alt=""
              width={200}
              height={200}
            />
          </span>
          <div>
            <h2 id="projetos-titulo" className={headingStyles.title}>
              {copy.title}
              <span>.</span>
            </h2>
            <p>{copy.subtitle}</p>
          </div>
        </ScrollReveal>
      </Container>
      <ProjectsCarousel projects={localizedProjects} />
    </Section>
  );
}
