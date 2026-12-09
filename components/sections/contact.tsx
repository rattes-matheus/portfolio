"use client";

import { useLanguage } from "@/components/providers/language-provider";
import { ExternalLink } from "lucide-react";
import Image from "next/image";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import headingStyles from "@/components/ui/editorial-heading.module.css";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { contacts } from "@/data/contacts";
import { ContactIcon } from "./contact-icons";
import styles from "./contact.module.css";

type ContactEntry = (typeof contacts)[number];

// Coordinates match the percentage tracks of the desktop grid in the CSS.
const desktopConnections = {
  linkedin: { path: "M290 450C370 450 350 530 445 530", node: "290 450" },
  github: { path: "M710 450C630 450 650 530 555 530", node: "710 450" },
  whatsapp: { path: "M290 890C370 890 350 740 445 740", node: "290 890" },
  instagram: { path: "M710 890C630 890 650 740 555 740", node: "710 890" },
};

function ContactCard({ contact }: { contact: ContactEntry }) {
  const {
    messages: { contact: copy },
  } = useLanguage();
  const { id, href } = contact;
  const name = id === "email" ? copy.email : contact.name;
  const opensNewTab = href && !href.startsWith("mailto:");
  const content = (
    <>
      <span className={styles.iconFrame}>
        <ContactIcon channel={id} className={styles.icon} />
      </span>
      <span className={styles.cardCopy}>
        <span className={styles.name}>{name}</span>
        <span className={styles.description}>{copy.descriptions[id]}</span>
        {!href && <span className="sr-only">{copy.unavailable}</span>}
      </span>
      <ExternalLink className={styles.externalIcon} aria-hidden="true" />
    </>
  );

  return href ? (
    <a
      className={styles.card}
      data-channel={id}
      href={href}
      target={opensNewTab ? "_blank" : undefined}
      rel={opensNewTab ? "noopener noreferrer" : undefined}
    >
      {content}
    </a>
  ) : (
    <div className={styles.card} data-channel={id}>
      {content}
    </div>
  );
}

function Trace({ path }: { path: string }) {
  return (
    <>
      <path
        className={styles.trace}
        d={path}
        vectorEffect="non-scaling-stroke"
      />
      <path
        className={styles.packet}
        d={path}
        pathLength={100}
        vectorEffect="non-scaling-stroke"
      />
    </>
  );
}

function Connection({
  channel,
  path,
  node,
}: {
  channel: ContactEntry["id"];
  path: string;
  node: string;
}) {
  return (
    <g data-channel={channel}>
      <Trace path={path} />
      <path
        className={styles.node}
        d={`M${node}h.01`}
        vectorEffect="non-scaling-stroke"
      />
    </g>
  );
}

function EmailConnection() {
  return (
    <svg
      className={`${styles.connections} ${styles.wide} ${styles.emailConnection}`}
      viewBox="0 0 1000 1000"
      preserveAspectRatio="none"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <Connection channel="email" path="M500 0V1000" node="500 0" />
    </svg>
  );
}

function ContactConnections({ stacked = false }: { stacked?: boolean }) {
  return (
    <svg
      className={`${styles.connections} ${stacked ? styles.stacked : styles.wide}`}
      viewBox="0 0 1000 1000"
      preserveAspectRatio="none"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      aria-hidden="true"
    >
      {stacked && <Trace path="M500 235H76Q40 235 40 253V928" />}
      {contacts.map(({ id }, index) => {
        // The mobile computer occupies 28% of the grid, followed by five equal rows.
        const rowCenter = 352 + index * 144;
        const connection = stacked
          ? { path: `M40 ${rowCenter}H80`, node: `80 ${rowCenter}` }
          : id === "email"
            ? null
            : desktopConnections[id];

        return connection ? (
          <Connection key={id} channel={id} {...connection} />
        ) : null;
      })}
    </svg>
  );
}

export function Contact({ className }: { className: string }) {
  const {
    messages: { contact: copy },
  } = useLanguage();
  return (
    <Section
      id="contato"
      aria-labelledby="contato-titulo"
      className={`${className} ${styles.section}`}
    >
      <Container className={styles.container}>
        <ScrollReveal
          as="header"
          className={`${headingStyles.intro} ${styles.intro}`}
          distance={10}
        >
          <h2 id="contato-titulo" className={headingStyles.title}>
            <span className={styles.titleLine}>{copy.titleFirst}</span> <br />
            {copy.titleLast}
          </h2>
          <Image
            className={styles.stamp}
            src="/illustrations/Selo postal retrô com alienígena pixelado.png"
            alt=""
            width={1536}
            height={1024}
            sizes="(max-width: 39.999rem) min(24vw, 112px), (max-width: 47.99rem) 20vw, (max-width: 100rem) 17vw, 272px"
          />
        </ScrollReveal>

        <ScrollReveal className={styles.network} direction="fade" delay={90}>
          <ContactConnections />
          <EmailConnection />
          <ContactConnections stacked />
          <div className={styles.computer} aria-hidden="true">
            <Image
              src="/illustrations/Computador Retrô com Prompt Pixelado.png"
              alt=""
              width={1536}
              height={1024}
              sizes="(max-width: 47.99rem) 260px, (max-width: 100rem) 29vw, 420px"
            />
          </div>
          {contacts.map((contact) => (
            <ContactCard key={contact.id} contact={contact} />
          ))}
        </ScrollReveal>

        <ScrollReveal className={styles.availability} direction="fade">
          <p>
            <span className={styles.statusDot} aria-hidden="true" />
            {copy.availability}
          </p>
        </ScrollReveal>
      </Container>
    </Section>
  );
}
