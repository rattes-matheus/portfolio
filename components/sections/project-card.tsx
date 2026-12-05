import { useLanguage } from "@/components/providers/language-provider";
import { interpolate } from "@/i18n/locale";
import { ArrowRight, ArrowUpRight, Bus, Car, CodeXml } from "lucide-react";
import Image from "next/image";
import { Button, buttonClassName } from "@/components/ui/button";
import { ButtonLink } from "@/components/ui/button-link";
import {
  DetailDialog,
  DetailDialogTrigger,
} from "@/components/ui/detail-dialog";
import type { Project } from "@/data/projects";
import styles from "./projects.module.css";

const illustrations = { car: Car, code: CodeXml, bus: Bus };

function GitHubAction({ githubUrl }: Pick<Project, "githubUrl">) {
  const {
    messages: { projects: copy },
  } = useLanguage();
  const content = (
    <>
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        width="16"
        height="16"
        fill="currentColor"
      >
        <path d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38l-.01-1.49c-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.63 7.63 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48l-.01 2.2c0 .21.15.46.55.38A8 8 0 0 0 8 0Z" />
      </svg>
      GitHub
      <ArrowUpRight aria-hidden="true" size={15} />
    </>
  );

  return githubUrl ? (
    <ButtonLink
      href={githubUrl}
      target="_blank"
      variant="secondary"
      size="sm"
      className={styles.action}
    >
      {content}
    </ButtonLink>
  ) : (
    <Button
      disabled
      size="sm"
      aria-label={copy.githubUnavailable}
      title={copy.repositoryUnavailable}
      className={styles.action}
    >
      {content}
    </Button>
  );
}

export function ProjectCard({
  project,
  visible,
}: {
  project: Project;
  visible: boolean;
}) {
  const {
    messages: { projects: copy },
  } = useLanguage();
  const Placeholder = illustrations[project.illustration];

  return (
    <article
      className={styles.project}
      data-project={project.id}
      inert={!visible}
    >
      <h3 className={styles.projectTitle}>{project.title}</h3>
      <DetailDialog
        title={project.title}
        label={copy.label}
        description={project.description}
        triggers={
          <>
            <DetailDialogTrigger
              className={styles.projectImage}
              aria-label={interpolate(copy.view, { name: project.title })}
            >
              {project.image ? (
                <span className={styles.illustrationFrame}>
                  <Image
                    src={project.image}
                    alt=""
                    fill
                    sizes="(min-width: 64rem) 33vw, (min-width: 40rem) 50vw, 80vw"
                    draggable={false}
                  />
                </span>
              ) : (
                <Placeholder
                  className={styles.placeholderIcon}
                  strokeWidth={1.25}
                  aria-hidden="true"
                />
              )}
            </DetailDialogTrigger>
            <p className={styles.summary}>{project.summary}</p>
            <div className={styles.actions}>
              <GitHubAction githubUrl={project.githubUrl} />
              <DetailDialogTrigger
                className={buttonClassName({
                  size: "sm",
                  className: styles.action,
                })}
                aria-label={interpolate(copy.detailsFor, {
                  name: project.title,
                })}
              >
                {copy.details} <ArrowRight size={15} aria-hidden="true" />
              </DetailDialogTrigger>
            </div>
          </>
        }
      >
        <dl className={styles.details}>
          <div>
            <dt>{copy.objectives}</dt>
            <dd>{project.objectives.join(" · ")}</dd>
          </div>
          <div>
            <dt>{copy.technologies}</dt>
            <dd>{project.technologies.join(" · ")}</dd>
          </div>
        </dl>
        <div>
          <GitHubAction githubUrl={project.githubUrl} />
        </div>
      </DetailDialog>
    </article>
  );
}
