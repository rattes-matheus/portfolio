import { introduction } from "./portfolio";

export const contacts = [
  {
    id: "email",
    href: "mailto:matheusrattes8@gmail.com",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/matheus-rattes-9a4023379/",
  },
  {
    id: "github",
    name: "GitHub",
    href: introduction.githubUrl,
  },
  {
    id: "whatsapp",
    name: "WhatsApp",
    href: "https://wa.me/5531975991126",
  },
  {
    id: "instagram",
    name: "Instagram",
    href: "https://www.instagram.com/rattes_matheus/",
  },
] as const satisfies readonly {
  id: string;
  name?: string;
  href: string | null;
}[];
