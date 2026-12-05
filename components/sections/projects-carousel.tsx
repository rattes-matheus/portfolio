"use client";

import { useLanguage } from "@/components/providers/language-provider";
import { interpolate } from "@/i18n/locale";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import {
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import type { Project } from "@/data/projects";
import { ProjectCard } from "./project-card";
import styles from "./projects.module.css";

// Match the breakpoints that size the columns in projects.module.css.
const desktop = "(min-width: 64rem)";
const tablet = "(min-width: 40rem)";

function subscribeToBreakpoints(onChange: () => void) {
  const queries = [window.matchMedia(desktop), window.matchMedia(tablet)];
  queries.forEach((query) => query.addEventListener("change", onChange));
  return () =>
    queries.forEach((query) => query.removeEventListener("change", onChange));
}

function getProjectsPerGroup() {
  if (window.matchMedia(desktop).matches) return 3;
  return window.matchMedia(tablet).matches ? 2 : 1;
}

export function ProjectsCarousel({
  projects,
}: {
  projects: readonly Project[];
}) {
  const { messages } = useLanguage();
  const copy = messages.projects;
  const projectsPerGroup = useSyncExternalStore(
    subscribeToBreakpoints,
    getProjectsPerGroup,
    () => 3,
  );
  const [selectedIndex, setSelectedIndex] = useState(0);
  const trackId = useId();
  const viewport = useRef<HTMLDivElement>(null);
  const touchStart = useRef<{ id: number; x: number; y: number } | null>(null);
  const suppressClick = useRef(false);
  const group = Math.floor(selectedIndex / projectsPerGroup);
  const groupCount = Math.ceil(projects.length / projectsPerGroup);
  const first = group * projectsPerGroup;
  const end = Math.min(first + projectsPerGroup, projects.length);

  function goToGroup(next: number) {
    if (next < 0 || next >= groupCount || next === group) return;

    if (
      viewport.current?.contains(document.activeElement) &&
      !document.activeElement?.closest("dialog")
    ) {
      viewport.current.focus({ preventScroll: true });
    }
    setSelectedIndex(next * projectsPerGroup);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (
      event.defaultPrevented ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      (event.target instanceof Element && event.target.closest("dialog"))
    ) {
      return;
    }

    const destination = {
      ArrowLeft: group - 1,
      ArrowRight: group + 1,
      Home: 0,
      End: groupCount - 1,
    }[event.key];

    if (typeof destination === "number") {
      event.preventDefault();
      goToGroup(destination);
    }
  }

  return (
    <div
      role="group"
      aria-roledescription={messages.common.carousel}
      aria-label={copy.carousel}
      onKeyDown={handleKeyDown}
    >
      <div className={`paper-texture ${styles.band}`}>
        <ScrollReveal direction="fade" duration={525}>
          <div className={styles.carousel}>
            <Button
              className={styles.arrow}
              variant="secondary"
              size="sm"
              aria-label={copy.previous}
              aria-controls={trackId}
              aria-disabled={group === 0}
              onClick={() => goToGroup(group - 1)}
            >
              <ArrowLeft size={22} aria-hidden="true" />
            </Button>
            <div
              ref={viewport}
              id={trackId}
              className={styles.viewport}
              role="group"
              aria-label={copy.list}
              tabIndex={0}
              onPointerDown={(event) => {
                suppressClick.current = false;
                if (
                  event.pointerType === "touch" &&
                  event.isPrimary &&
                  !(
                    event.target instanceof Element &&
                    event.target.closest("dialog")
                  )
                ) {
                  touchStart.current = {
                    id: event.pointerId,
                    x: event.clientX,
                    y: event.clientY,
                  };
                }
              }}
              onPointerCancel={() => {
                touchStart.current = null;
              }}
              onPointerUp={(event) => {
                const start = touchStart.current;
                if (start?.id !== event.pointerId) return;

                touchStart.current = null;
                const dx = event.clientX - start.x;
                const dy = event.clientY - start.y;
                if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy) * 1.25) {
                  suppressClick.current = true;
                  goToGroup(group + (dx < 0 ? 1 : -1));
                }
              }}
              onClickCapture={(event) => {
                if (suppressClick.current && event.detail > 0) {
                  event.preventDefault();
                  event.stopPropagation();
                  suppressClick.current = false;
                }
              }}
            >
              <div
                className={styles.track}
                style={{ "--group": group } as CSSProperties}
              >
                {projects.map((project, index) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    visible={index >= first && index < end}
                  />
                ))}
              </div>
            </div>
            <Button
              className={styles.arrow}
              variant="secondary"
              size="sm"
              aria-label={copy.next}
              aria-controls={trackId}
              aria-disabled={group === groupCount - 1}
              onClick={() => goToGroup(group + 1)}
            >
              <ArrowRight size={22} aria-hidden="true" />
            </Button>
          </div>
        </ScrollReveal>
      </div>
      <Container className={styles.footer}>
        <span className={styles.footerDecorationLeft} aria-hidden="true">
          <Image
            src="/illustrations/Ícone de Código com Linha Retro.png"
            alt=""
            width={400}
            height={200}
          />
        </span>
        <div
          className={styles.pagination}
          role="group"
          aria-label={copy.groups}
        >
          {Array.from({ length: groupCount }, (_, index) => (
            <button
              key={index}
              type="button"
              aria-label={interpolate(copy.goToGroup, { group: index + 1 })}
              aria-controls={trackId}
              aria-current={group === index ? "true" : undefined}
              className={styles.dot}
              onClick={() => goToGroup(index)}
            />
          ))}
        </div>
        <p className="sr-only" role="status">
          {projectsPerGroup === 1
            ? interpolate(copy.singleStatus, {
                first: first + 1,
                total: projects.length,
              })
            : interpolate(copy.groupStatus, {
                first: first + 1,
                last: end,
                total: projects.length,
              })}
        </p>
        <span className={styles.footerDecoration} aria-hidden="true">
          <Image
            src="/illustrations/Lâmpada Retrô com Linha Verde.png"
            alt=""
            width={200}
            height={200}
          />
        </span>
      </Container>
    </div>
  );
}
