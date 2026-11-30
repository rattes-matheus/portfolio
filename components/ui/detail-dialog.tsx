"use client";

import { X } from "lucide-react";
import { useId, useRef, type ReactNode } from "react";
import styles from "./detail-dialog.module.css";

export function DetailDialog({
  title,
  label,
  description,
  trigger,
  triggerClassName,
  metadata,
  children,
}: {
  title: string;
  label: string;
  description: string;
  trigger: ReactNode;
  triggerClassName: string;
  metadata?: ReactNode;
  children: ReactNode;
}) {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const pressedBackdrop = useRef(false);

  return (
    <>
      <button
        ref={button}
        type="button"
        className={triggerClassName}
        aria-haspopup="dialog"
        aria-controls={id}
        onClick={() => {
          if (!dialog.current) return;
          dialog.current.showModal();
          dialog.current.scrollTop = 0;
          closeButton.current?.focus({ preventScroll: true });
        }}
      >
        {trigger}
      </button>
      <dialog
        ref={dialog}
        id={id}
        data-portfolio-dialog=""
        className={`paper-texture ${styles.dialog}`}
        aria-labelledby={`${id}-title`}
        aria-describedby={`${id}-description`}
        onClose={() => button.current?.focus({ preventScroll: true })}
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
            aria-label="Fechar detalhes"
            onClick={() => dialog.current?.close()}
          >
            <X size={22} aria-hidden="true" />
          </button>
          <p className={styles.label}>{label}</p>
          <h3 id={`${id}-title`} className={styles.title}>
            {title}
          </h3>
          {metadata}
          <p id={`${id}-description`}>{description}</p>
          {children}
        </div>
      </dialog>
    </>
  );
}
