export interface Project {
  id: string;
  title: string;
  summary: string;
  description: readonly string[];
  objectives: readonly string[];
  technologies: readonly string[];
  features: readonly string[];
  illustration: "car" | "code" | "bus";
  image?: string;
  githubUrl?: string;
}

export const projects = [
  {
    id: "car-station",
    title: "Car Station",
    illustration: "car",
    image: "/images/Menu de Seleção Automotiva.png",
    githubUrl: "https://github.com/M1GU1lL1M/carros",
    technologies: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: "laboratorio-lp",
    title: "Laboratório LP",
    illustration: "code",
    image: "/images/IDE Java com Diagrama de Pilha.png",
    githubUrl: "https://github.com/rattes-matheus/LP",
    technologies: ["Java 17", "Maven", "JUnit 5"],
  },
  {
    id: "campimove",
    title: "CampiMove",
    illustration: "bus",
    image: "/images/Painel Moderno do CampiMove.png",
    githubUrl: "https://github.com/rattes-matheus/CampiMove",
    technologies: [
      "Java 21",
      "Spring Boot",
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
    ],
  },
  {
    id: "medusa",
    title: "Medusa - Ataque de Brute Force",
    illustration: "code",
    image: "/images/medusa.png",
    githubUrl: "https://github.com/rattes-matheus/medusa_bruteforce",
    technologies: [
      "Kali Linux",
      "Medusa",
      "Nmap",
      "Metasploitable 2",
      "VirtualBox",
      "Enum4linux",
    ],
  },
  {
    id: "malware-attacks",
    title: "Malware Attacks",
    illustration: "code",
    image: "/images/malware-attacks.png",
    githubUrl: "https://github.com/rattes-matheus/malwares_bootcamp",
    technologies: [
      "Python",
      "Cryptography",
      "Pynput",
      "Linux",
      "Cibersegurança",
    ],
  },
] as const;
