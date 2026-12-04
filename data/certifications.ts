export type Certification = {
  id: string;
  name: string;
  institution: string;
  description: string;
  year: number;
  hours?: number;
  image: string;
  verificationUrl?: string;
};

// Dados e imagens provisórios. Substitua cada registro pelos dados oficiais
// e use verificationUrl somente quando houver um link real de validação.
export const certifications: readonly Certification[] = [
  {
    id: "fundamentos-de-redes",
    name: "Fundamentos de Redes",
    institution: "Instituição emissora",
    description:
      "Apresenta os modelos TCP/IP e OSI, o endereçamento IP e os protocolos mais usados em redes locais. O objetivo é interpretar o tráfego e diagnosticar problemas básicos de conectividade.",
    year: 2026,
    image: "/certifications/fundamentos-de-redes.webp",
  },
  {
    id: "seguranca-da-informacao",
    name: "Segurança da Informação",
    institution: "Instituição emissora",
    description:
      "Aborda os princípios de confidencialidade, integridade e disponibilidade. A certificação introduz práticas de controle de acesso, identificação de riscos e proteção de informações.",
    year: 2026,
    hours: 40,
    image: "/certifications/seguranca-da-informacao.webp",
  },
  {
    id: "administracao-linux",
    name: "Administração Linux",
    institution: "Instituição emissora",
    description:
      "Apresenta o uso do terminal, o gerenciamento de usuários e permissões e a configuração de serviços. O objetivo é preparar para tarefas rotineiras de administração de sistemas Linux.",
    year: 2025,
    hours: 32,
    image: "/certifications/administracao-linux.webp",
  },
  {
    id: "infraestrutura-em-nuvem",
    name: "Infraestrutura em Nuvem",
    institution: "Instituição emissora",
    description:
      "Introduz os serviços de computação, armazenamento e rede em nuvem. A certificação explora como provisionar recursos e avaliar requisitos de segurança e disponibilidade.",
    year: 2025,
    hours: 24,
    image: "/certifications/infraestrutura-em-nuvem.webp",
  },
  {
    id: "introducao-a-ciencia-de-dados",
    name: "Introdução à Ciência de Dados",
    institution: "Instituição emissora",
    description:
      "Aborda a preparação, a exploração e a visualização de dados. O objetivo é formular perguntas e comunicar conclusões a partir de análises simples.",
    year: 2024,
    image: "/certifications/introducao-a-ciencia-de-dados.webp",
  },
];
