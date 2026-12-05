export type Certification = {
  id: string;
  name: string;
  institution: string;
  description: string;
  year: number;
  hours?: number;
  image: string;
  verificationUrl?: string;
  placeholder?: boolean;
};

// Dados e imagens provisórios. Substitua cada registro pelos dados oficiais
// e retire placeholder quando a imagem for substituída pelo documento oficial.
export const certifications = [
  {
    id: "fundamentos-de-redes",
    placeholder: true,
    year: 2026,
    image: "/certifications/fundamentos-de-redes.webp",
  },
  {
    id: "seguranca-da-informacao",
    placeholder: true,
    year: 2026,
    hours: 40,
    image: "/certifications/seguranca-da-informacao.webp",
  },
  {
    id: "administracao-linux",
    placeholder: true,
    year: 2025,
    hours: 32,
    image: "/certifications/administracao-linux.webp",
  },
  {
    id: "infraestrutura-em-nuvem",
    placeholder: true,
    year: 2025,
    hours: 24,
    image: "/certifications/infraestrutura-em-nuvem.webp",
  },
  {
    id: "introducao-a-ciencia-de-dados",
    placeholder: true,
    year: 2024,
    image: "/certifications/introducao-a-ciencia-de-dados.webp",
  },
] as const satisfies readonly (Omit<
  Certification,
  "name" | "institution" | "description"
> & { institution?: string })[];
