"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties, HTMLAttributes } from "react";
import styles from "./scroll-reveal.module.css";

type ScrollRevealProps = HTMLAttributes<HTMLElement> & {
  as?: "div" | "figure" | "h2" | "header" | "p";
  direction?: "up" | "right" | "fade";
  duration?: number;
  delay?: number;
  distance?: number;
  threshold?: number;
};

export function ScrollReveal({
  as: Tag = "div",
  direction = "up",
  duration = 650,
  delay = 0,
  distance = 12,
  threshold = 0.1,
  className,
  style,
  onAnimationEnd,
  onFocusCapture,
  ...props
}: ScrollRevealProps) {
  const target = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = target.current;
    if (!element || typeof IntersectionObserver === "undefined") {
      return;
    }

    const section = element.closest("section[id]");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function finishIfReduced() {
      if (
        reducedMotion.matches &&
        element?.dataset.revealState === "entering"
      ) {
        element.dataset.revealState = "revealed";
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || entry.intersectionRatio < threshold)
          return;

        if (element.dataset.revealState === "pending") {
          element.dataset.revealStarted = "";
          element.dataset.revealState =
            reducedMotion.matches || element.matches(":focus-within")
              ? "revealed"
              : "entering";
        }
        observer.disconnect();
      },
      { threshold },
    );

    // Observe individual thresholds again only after the whole section exits.
    const sectionObserver = section
      ? new IntersectionObserver(([entry]) => {
          if (entry.isIntersecting) {
            if (element.dataset.revealState === "pending") {
              observer.observe(element);
            }
          } else {
            observer.disconnect();
            observer.takeRecords();
            element.dataset.revealState = "pending";
          }
        })
      : null;

    reducedMotion.addEventListener("change", finishIfReduced);
    element.dataset.revealState ??= "pending";
    if (section && sectionObserver) {
      sectionObserver.observe(section);
    } else {
      observer.observe(element);
    }

    return () => {
      reducedMotion.removeEventListener("change", finishIfReduced);
      sectionObserver?.disconnect();
      observer.disconnect();
      if (element.dataset.revealState === "pending") {
        delete element.dataset.revealState;
      }
    };
  }, [threshold]);

  const animationStyle = {
    ...style,
    "--reveal-duration": `${duration}ms`,
    "--reveal-delay": `${delay}ms`,
    "--reveal-distance": `${distance}px`,
  } as CSSProperties;

  return (
    <Tag
      {...props}
      ref={(element) => {
        target.current = element;
      }}
      className={className ? `${styles.reveal} ${className}` : styles.reveal}
      data-reveal-direction={direction}
      style={animationStyle}
      onAnimationEnd={(event) => {
        if (
          event.target === event.currentTarget &&
          event.currentTarget.dataset.revealState === "entering"
        ) {
          event.currentTarget.dataset.revealState = "revealed";
        }
        onAnimationEnd?.(event);
      }}
      onFocusCapture={(event) => {
        event.currentTarget.dataset.revealStarted = "";
        event.currentTarget.dataset.revealState = "revealed";
        onFocusCapture?.(event);
      }}
    />
  );
}
