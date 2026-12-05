"use client";

import { useLanguage } from "@/components/providers/language-provider";
import Image from "next/image";
import styles from "@/components/decorative/hero-collage.module.css";

export function HeroPortrait() {
  const { messages } = useLanguage();
  return (
    <div className="mx-auto w-full max-w-80 px-2 py-2 lg:max-w-none lg:px-7 lg:py-6">
      <div
        className={`${styles.frame} mx-auto max-w-[30rem] rotate-2 rounded-[1px] border border-border bg-surface p-3 pb-9 shadow-paper sm:p-4 sm:pb-11 lg:rotate-5 lg:pb-14`}
      >
        <div className="relative aspect-[4/5] border border-border bg-background">
          <Image
            src="/images/profile_picture.jpeg"
            alt={messages.hero.portrait}
            fill
            preload
            sizes="(min-width: 80rem) 446px, (min-width: 64rem) 40vw, (min-width: 24rem) 270px, 82vw"
            className="object-cover object-[50%_20%]"
          />
        </div>
      </div>
    </div>
  );
}
