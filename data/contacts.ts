import { introduction } from "./portfolio";

type ContactChannel =
  "email" | "linkedin" | "github" | "whatsapp" | "instagram";

type Contact = {
  id: ContactChannel;
  name: string;
  description: string;
  href: string | null;
};

export const contacts: readonly Contact[] = [
  {
    id: "email",
    name: "E-mail",
    description: "Envie uma mensagem.",
    href: "mailto:matheusrattes8@gmail.com",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    description: "Conecte-se profissionalmente.",
    href: "https://www.linkedin.com/in/matheus-rattes-9a4023379/",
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
    href: "https://wa.me/5531975991126",
  },
  {
    id: "instagram",
    name: "Instagram",
    description: "Acompanhe meu dia a dia.",
    href: "https://www.instagram.com/rattes_matheus/",
  },
];
