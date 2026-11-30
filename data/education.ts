export type EducationEntry = {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  period: string;
  institution?: string;
  summary?: string;
  description: string;
  areas: readonly string[];
  technologies: readonly string[];
  image: string;
};

export const academicEducation: EducationEntry = {
  id: "redes",
  image: "/illustrations/Rede Vintage de Dispositivos Conectados.png",
  label: "Formação acadêmica",
  title: "Redes de Computadores",
  institution: "UFCI-MG",
  subtitle: "Ensino Médio Integrado ao Técnico",
  period: "2024 — 2026",
  description:
    "Formação técnica em Redes de Computadores integrada ao ensino médio, abrangendo infraestrutura de redes, sistemas operacionais e tecnologias de comunicação.",
  areas: ["Infraestrutura de redes", "Comunicação de dados"],
  technologies: ["Redes de computadores", "Sistemas operacionais"],
};

export const scientificExperience: readonly EducationEntry[] = [
  {
    id: "estatistica",
    image: "/illustrations/Gráficos Vintage em Verde Oliva.png",
    label: "IC_01 / Voluntário",
    title: "Estatística e Dados",
    subtitle: "Iniciação Científica",
    period: "1 ano",
    summary: "Pesquisa, análise estatística e linguagem R.",
    description:
      "Participação voluntária durante um ano em atividades de pesquisa científica, análise estatística e utilização da linguagem R.",
    areas: ["Estatística", "Análise de dados"],
    technologies: ["Linguagem R"],
  },
  {
    id: "seguranca",
    image: "/illustrations/Cadeado Cibernético em Microchip Retro.png",
    label: "IC_02 / Voluntário",
    title: "Segurança e ROP",
    subtitle: "Iniciação Científica",
    period: "1 ano",
    summary: "Segurança de software e reutilização de código.",
    description:
      "Participação voluntária durante um ano em pesquisa voltada à segurança computacional, com foco em Return-Oriented Programming (ROP) e técnicas de reutilização de código.",
    areas: ["Segurança computacional", "Segurança de software"],
    technologies: [
      "Return-Oriented Programming (ROP)",
      "Reutilização de código",
    ],
  },
];
