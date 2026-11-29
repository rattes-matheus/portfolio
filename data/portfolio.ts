export const navigation: ReadonlyArray<{
  label: string;
  section: string;
  available?: boolean;
}> = [
  { label: "Início", section: "inicio", available: true },
  { label: "Sobre", section: "sobre", available: true },
  { label: "Formação", section: "formacao" },
  { label: "Projetos", section: "projetos" },
  { label: "Contato", section: "contato" },
];

export const introduction = {
  label: "PORTFÓLIO PESSOAL",
  name: "Matheus Rattes",
  subtitle: "Computação, segurança e infraestrutura.",
  description:
    "Formado pela UFCI-MG em Redes de Comptadores, curioso em entender como as coisas funcionam e em constante busca por aprender, construir e experimentar",
  projectsLabel: "Conheça meu trabalho",
  githubUrl: "https://github.com/rattes-matheus",
  location: "Belo Horizonte, BR",
};

export const about: { paragraphs: readonly string[]; resumeHref?: string } = {
  paragraphs: [
    "Minha curiosidade pela computação vai além das linhas de código. Busco compreender como as coisas funcionam, explorar novas ideias e transformar conhecimento em soluções.",
    "Entre pesquisa e desenvolvimento, sigo construindo minha trajetória na tecnologia.",
  ],
};
