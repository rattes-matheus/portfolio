"use client";

import { useLanguage } from "@/components/providers/language-provider";
import { interpolate } from "@/i18n/locale";
import Image from "next/image";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import { Container } from "@/components/layout/container";
import { buttonClassName } from "@/components/ui/button";
import { DetailDialog } from "@/components/ui/detail-dialog";
import type { Certification } from "@/data/certifications";
import { CertificatePreview } from "./certificate-preview";
import styles from "./certifications.module.css";

const transitionDuration = 600;
const slideOffsets = [-2, -1, 0, 1, 2];

function wrap(index: number, count: number) {
  return ((index % count) + count) % count;
}

function formatCount(value: number) {
  return String(value).padStart(2, "0");
}

export function CertificationsCarousel({
  certifications,
}: {
  certifications: readonly Certification[];
}) {
  const { messages } = useLanguage();
  const copy = messages.certifications;
  const [position, setPosition] = useState(0);
  const trackId = useId();
  const viewport = useRef<HTMLDivElement>(null);
  // Keep positions continuous across the last-to-first boundary.
  const current = useRef(0);
  const destination = useRef(0);
  const timer = useRef<number | undefined>(undefined);
  const touchStart = useRef<{ id: number; x: number; y: number } | null>(null);
  const suppressClick = useRef(false);
  const count = certifications.length;
  const selectedIndex = wrap(position, count);
  const selected = certifications[selectedIndex];
  const metadata = [
    selected.institution,
    selected.date,
    selected.hours && interpolate(copy.hours, { hours: selected.hours }),
    selected.modality,
    selected.status,
  ]
    .filter(Boolean)
    .join(" · ");

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function navigate(target: number) {
    if (count < 2) return;
    destination.current = target;
    if (timer.current !== undefined) return;

    function advance() {
      timer.current = undefined;
      if (
        current.current === destination.current ||
        document.activeElement?.closest("dialog[open]")
      ) {
        return;
      }

      if (viewport.current?.contains(document.activeElement)) {
        viewport.current.focus({ preventScroll: true });
      }

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        current.current = destination.current;
      } else {
        current.current += Math.sign(destination.current - current.current);
        // Keep only the latest destination while the current step finishes.
        timer.current = window.setTimeout(advance, transitionDuration);
      }
      setPosition(current.current);
    }

    advance();
  }

  function select(index: number) {
    const forward = wrap(index - current.current, count);
    const distance = forward > count / 2 ? forward - count : forward;
    navigate(current.current + distance);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (
      event.defaultPrevented ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      (event.target instanceof Element && event.target.closest("dialog"))
    ) {
      return;
    }

    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      if (event.target instanceof HTMLAnchorElement) {
        viewport.current?.focus({ preventScroll: true });
      }
      navigate(current.current + (event.key === "ArrowLeft" ? -1 : 1));
    }
  }

  return (
    <div
      className={styles.carouselContent}
      role="group"
      aria-roledescription={messages.common.carousel}
      aria-label={copy.title}
      onKeyDown={handleKeyDown}
      style={
        { "--coverflow-duration": `${transitionDuration}ms` } as CSSProperties
      }
    >
      <div
        ref={viewport}
        id={trackId}
        className={styles.viewport}
        role="group"
        aria-label={copy.documents}
        tabIndex={0}
        onPointerDown={(event) => {
          suppressClick.current = false;
          if (event.pointerType === "touch" && event.isPrimary) {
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
            navigate(current.current + (dx < 0 ? 1 : -1));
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
        <Image
          className={styles.guilloche}
          src="/illustrations/Rosácea Circular em Linhas Douradas.png"
          alt=""
          width={1536}
          height={1024}
          sizes="(min-width: 64rem) 460px, 280px"
        />
        {(count > 1 ? slideOffsets : [0]).map((offset) => {
          const slidePosition = position + offset;
          const entry = certifications[wrap(slidePosition, count)];
          const isSide = Math.abs(offset) === 1;

          return (
            <div
              key={`${entry.id}:${slidePosition}`}
              data-offset={offset}
              className={styles.document}
              aria-hidden={!isSide}
            >
              <CertificatePreview entry={entry} />
              {isSide && (
                <button
                  type="button"
                  className={styles.sideButton}
                  aria-label={interpolate(
                    offset < 0 ? copy.previous : copy.next,
                    { name: entry.name },
                  )}
                  onClick={() => navigate(slidePosition)}
                />
              )}
            </div>
          );
        })}
      </div>

      <div className={styles.barcode} aria-hidden="true">
        <Image
          src="/illustrations/Código de Barras Verde Florestal.png"
          alt=""
          width={2172}
          height={724}
          sizes="(min-width: 64rem) 185px, 120px"
        />
        <div className={styles.barcodeId}>
          {certifications.map(({ id, declaration }, index) => (
            <span
              key={id}
              className={styles.description}
              aria-hidden={index !== selectedIndex}
            >
              {declaration ? "DOC" : "CERT"} —{" "}
              {String(index + 1).padStart(3, "0")}
            </span>
          ))}
        </div>
      </div>
      <Container className={styles.details}>
        <div className={styles.copy}>
          {certifications.map((entry, index) => (
            <div
              key={entry.id}
              className={styles.description}
              aria-hidden={index !== selectedIndex}
            >
              <h3>{entry.name}</h3>
              <p>
                {entry.institution} · {entry.year}
                {entry.hours && ` · ${entry.hours}h`}
              </p>
            </div>
          ))}
        </div>
        <div className={styles.actions}>
          <DetailDialog
            className={styles.documentDialog}
            title={selected.name}
            label={selected.declaration ? copy.declaration : copy.label}
            metadata={<p className={styles.modalMetadata}>{metadata}</p>}
            description={selected.description}
            trigger={selected.declaration ? copy.viewDeclaration : copy.view}
            triggerClassName={buttonClassName({
              variant: "primary",
              size: "sm",
              className: styles.action,
            })}
          >
            <a
              href={`/certifications/${encodeURIComponent(selected.pdf)}`}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClassName({
                variant: "secondary",
                size: "sm",
                className: styles.pdfLink,
              })}
            >
              {copy.openPdf}
            </a>
            <CertificatePreview entry={selected} fullSize />
          </DetailDialog>
        </div>
        {count > 1 && (
          <>
            <p className={styles.counter} aria-hidden="true">
              {formatCount(selectedIndex + 1)} / {formatCount(count)}
            </p>
            <p className={styles.swipeHint}>{copy.swipe}</p>
            <div
              className={styles.indicators}
              role="group"
              aria-label={copy.select}
            >
              {certifications.map((entry, index) => (
                <button
                  key={entry.id}
                  type="button"
                  className={styles.indicator}
                  aria-label={interpolate(copy.indicator, {
                    index: index + 1,
                    name: entry.name,
                  })}
                  aria-controls={trackId}
                  aria-current={index === selectedIndex ? "true" : undefined}
                  onClick={() => select(index)}
                />
              ))}
            </div>
          </>
        )}
        <p className="sr-only" role="status">
          {interpolate(copy.status, {
            index: selectedIndex + 1,
            total: count,
            name: selected.name,
          })}
        </p>
      </Container>
    </div>
  );
}
