export const navigation: ReadonlyArray<{
  label: string;
  section: string;
  available?: boolean;
}> = [
  { label: "Início", section: "inicio", available: true },
  { label: "Sobre", section: "sobre", available: true },
  { label: "Formação", section: "formacao", available: true },
  { label: "Projetos", section: "projetos", available: true },
  { label: "Certificações", section: "certificacoes", available: true },
  { label: "Contato", section: "contato", available: true },
];

export const introduction = {
  label: "PORTFÓLIO PESSOAL",
  name: "Matheus Rattes",
  subtitle: "Computação, segurança e infraestrutura.",
  description:
    "Formado pela UFCI-MG (antigo CEFET-MG) em Redes de Computadores, curioso em entender como as coisas funcionam e em constante busca por aprender, construir e experimentar",
  projectsLabel: "Conheça meu trabalho",
  githubUrl: "https://github.com/rattes-matheus",
  location: "Belo Horizonte, BR",
};

export const about: { paragraphs: readonly string[]; resumeHref?: string } = {
  paragraphs: [
    "Desde criança, sou fascinado pelo universo da computação e pela possibilidade de entender como a tecnologia funciona, sempre tendo contato com essa área. Minha curiosidade sempre me levou a explorar tanto o hardware quanto o software, buscando compreender desde os componentes físicos de um computador até a lógica por trás de cada programa.",
    "Hoje, essa paixão se reflete no meu interesse por desenvolvimento, segurança computacional e infraestrutura de redes, e busco oportunidades de aprender e atuar no mercado de TI ",
  ],
};
