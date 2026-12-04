import { introduction } from "./portfolio";

type ContactChannel =
  "email" | "linkedin" | "github" | "whatsapp" | "instagram";

type Contact = {
  id: ContactChannel;
  name: string;
  description: string;
  href: string | null;
};

// Use the full destination, including mailto: for an email address.
export const contacts: readonly Contact[] = [
  {
    id: "email",
    name: "E-mail",
    description: "Envie uma mensagem.",
    href: null,
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    description: "Conecte-se profissionalmente.",
    href: null,
  },
  {
    id: "github",
    name: "GitHub",
    description: "Explore meus projetos.",
    href: introduction.githubUrl,
  },
  {
    id: "whatsapp",
    name: "WhatsApp",
    description: "Converse diretamente.",
    href: null,
  },
  {
    id: "instagram",
    name: "Instagram",
    description: "Acompanhe meu dia a dia.",
    href: null,
  },
];
