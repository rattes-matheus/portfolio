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
  image: string;
};

export const academicEducation = {
  id: "redes",
  image: "/illustrations/Rede Retrô com Servidores e Wi-Fi.png",
  institution: "UFCI-MG",
} as const;

export const scientificExperience = [
  {
    id: "estatistica",
    image: "/illustrations/Gráficos Vintage em Verde Oliva.png",
  },
  {
    id: "seguranca",
    image: "/illustrations/Cadeado Cibernético em Microchip Retro.png",
  },
] as const;
