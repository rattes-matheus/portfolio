"use client";

import { useLanguage } from "@/components/providers/language-provider";
import { X } from "lucide-react";
import {
  createContext,
  useContext,
  useId,
  useRef,
  type ComponentProps,
  type MouseEvent,
  type ReactNode,
} from "react";
import { LanguageToggle } from "./language-toggle";
import styles from "./detail-dialog.module.css";

type TriggerProps = {
  type: "button";
  "aria-haspopup": "dialog";
  "aria-controls": string;
  onClick: (event: MouseEvent<HTMLButtonElement>) => void;
};

const DialogTriggerContext = createContext<TriggerProps | null>(null);

export function DetailDialogTrigger(props: ComponentProps<"button">) {
  const trigger = useContext(DialogTriggerContext);
  return <button {...props} {...trigger} />;
}

type DialogTriggers =
  | { trigger: ReactNode; triggerClassName: string; triggers?: never }
  | {
      trigger?: never;
      triggerClassName?: never;
      triggers: ReactNode;
    };

export function DetailDialog({
  title,
  label,
  description,
  trigger,
  triggerClassName,
  triggers,
  metadata,
  className = "",
  children,
}: {
  title: string;
  label: string;
  description: string | readonly string[];
  metadata?: ReactNode;
  className?: string;
  children: ReactNode;
} & DialogTriggers) {
  const { messages } = useLanguage();
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const pressedBackdrop = useRef(false);
  function openDialog(event: MouseEvent<HTMLButtonElement>) {
    if (!dialog.current) return;
    opener.current = event.currentTarget;
    dialog.current.showModal();
    dialog.current.scrollTop = 0;
    closeButton.current?.focus({ preventScroll: true });
  }
  const triggerProps: TriggerProps = {
    type: "button",
    "aria-haspopup": "dialog",
    "aria-controls": id,
    onClick: openDialog,
  };

  return (
    <>
      <DialogTriggerContext value={triggerProps}>
        {triggers ?? (
          <DetailDialogTrigger className={triggerClassName}>
            {trigger}
          </DetailDialogTrigger>
        )}
      </DialogTriggerContext>
      <dialog
        ref={dialog}
        id={id}
        data-portfolio-dialog=""
        className={`paper-texture ${styles.dialog} ${className}`}
        aria-labelledby={`${id}-title`}
        aria-describedby={`${id}-description`}
        onClose={() => opener.current?.focus({ preventScroll: true })}
        onPointerDown={(event) => {
          pressedBackdrop.current = event.target === event.currentTarget;
        }}
        onClick={(event) => {
          if (pressedBackdrop.current && event.target === event.currentTarget) {
            event.currentTarget.close();
          }
          pressedBackdrop.current = false;
        }}
      >
        <div className={styles.content}>
          <button
            ref={closeButton}
            type="button"
            className={styles.close}
            aria-label={messages.dialog.close}
            onClick={() => dialog.current?.close()}
          >
            <X size={22} aria-hidden="true" />
          </button>
          <div className={styles.language}>
            <LanguageToggle />
          </div>
          <p className={styles.label}>{label}</p>
          <h3 id={`${id}-title`} className={styles.title}>
            {title}
          </h3>
          {metadata}
          {typeof description === "string" ? (
            <p id={`${id}-description`}>{description}</p>
          ) : (
            <div id={`${id}-description`} className={styles.paragraphs}>
              {description.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          )}
          {children}
        </div>
      </dialog>
    </>
  );
}
