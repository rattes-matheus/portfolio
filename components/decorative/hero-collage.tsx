"use client";

import { useLanguage } from "@/components/providers/language-provider";
import { HeroArtworkCopy } from "./hero-artwork-copy";
import Image from "next/image";
import type { ReactNode } from "react";
import styles from "./hero-collage.module.css";

const illustrations = [
  {
    key: "paperBeige",
    file: "Papel Antigo Quadriculado em Tons Terrosos.png",
    width: 1254,
    height: 1254,
    sizes: "(min-width: 1024px) 460px, 75vw",
  },
  {
    key: "paperBeige2",
    file: "Papel Antigo Quadriculado em Tons Terrosos.png",
    width: 1254,
    height: 1254,
    sizes: "460px",
  },
  {
    key: "paperBeige3",
    file: "Papel Antigo Quadriculado em Tons Terrosos.png",
    width: 1254,
    height: 1254,
    sizes: "460px",
  },
  {
    key: "paperGreen",
    file: "Papel Quadriculado Verde Oliva Vintage.png",
    width: 1254,
    height: 1254,
    sizes: "(min-width: 1024px) 370px, 60vw",
  },
  {
    key: "terminal",
    file: "Terminal Verde com Lista de Interesses.png",
    width: 1291,
    height: 1218,
    sizes: "285px",
  },
  {
    key: "computer",
    file: "Computador Vintage em Halftone Retro.png",
    width: 1536,
    height: 1024,
    sizes: "(min-width: 1024px) 240px, 38vw",
  },
  {
    key: "note",
    file: "Nota Vintage de Tecnologia em Papel.png",
    width: 1330,
    height: 1182,
    sizes: "190px",
  },
  {
    key: "microchip",
    file: "Ícone de Microchip Verde Oliva.png",
    width: 1536,
    height: 1024,
    sizes: "120px",
  },
  {
    key: "pacman",
    file: "Ícone pixelado verde com pellets.png",
    width: 1774,
    height: 887,
    sizes: "130px",
  },
  {
    key: "alien",
    file: "Alienígena Pixelado Verde Militar.png",
    width: 1536,
    height: 1024,
    sizes: "130px",
  },
] as const;

export function HeroCollage({ children }: { children: ReactNode }) {
  const { locale, messages } = useLanguage();

  return (
    <div className={styles.collage}>
      {illustrations.map(({ key, file, width, height, sizes }) => {
        const source = `/illustrations/${file}`;
        const className = `${styles.asset} ${styles[key]}`;

        return locale === "en" && (key === "note" || key === "terminal") ? (
          <HeroArtworkCopy
            key={key}
            kind={key}
            source={source}
            className={className}
            copy={messages.hero.artwork}
          />
        ) : (
          <Image
            key={key}
            src={source}
            alt=""
            width={width}
            height={height}
            sizes={sizes}
            className={className}
          />
        );
      })}
      <div className={styles.portrait}>{children}</div>
    </div>
  );
}

export function HeroPixelMosaic() {
  return (
    <Image
      src="/illustrations/Mosaico Pixelado Verde Oliva.png"
      alt=""
      width={1774}
      height={887}
      sizes="240px"
      className={styles.mosaic}
    />
  );
}
