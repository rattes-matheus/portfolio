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

export const academicEducation: EducationEntry = {
  id: "redes",
  image: "/illustrations/Rede Retrô com Servidores e Wi-Fi.png",
  label: "Formação acadêmica",
  title: "Redes de Computadores",
  institution: "UFCI-MG",
  subtitle: "Ensino Médio Integrado ao Técnico",
  period: "2024 — 2026",
  description:
    "Minha formação em Redes de Computadores na UFCI-MG vai muito além do aprendizado técnico. Ao longo do curso, tive a oportunidade de desenvolver projetos de programação em equipe, participar de visitas técnicas e conhecer de perto como os conhecimentos adquiridos em sala de aula são aplicados no mundo real. Essas experiências contribuíram significativamente para minha evolução pessoal, acadêmica e profissional, ampliando minha visão de mundo e fortalecendo habilidades como trabalho em equipe, pensamento crítico, autonomia e resolução de problemas. Além de me preparar para os desafios do mercado de trabalho, a UFCI-MG despertou em mim uma curiosidade ainda maior pela computação e pelas inúmeras possibilidades de transformar ideias em soluções por meio da tecnologia.",
  areas: ["Infraestrutura de redes", "Sistemas operacionais", "Segurança", "Dados", "Programação Web", "Lógica de programação", "Hardware", "Internet"],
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
      "Minha iniciação científica na área de Estatística é voltada à análise de dados educacionais, tendo como objeto de estudo os processos seletivos da UFCI-MG entre 2018 e 2024. A pesquisa busca identificar padrões de desempenho, tendências e desigualdades educacionais por meio da aplicação de métodos estatísticos e técnicas de análise de dados utilizando a linguagem R. Essa experiência me proporciona a oportunidade de trabalhar com dados reais, aprofundar meus conhecimentos em programação, estatística e metodologia científica, além de desenvolver uma visão mais crítica e analítica sobre problemas da sociedade. Por meio da pesquisa, busco compreender como a tecnologia e a ciência de dados podem transformar informações em conhecimento relevante, contribuindo para decisões institucionais mais fundamentadas e para o aprimoramento da educação.",
    areas: ["Estatística", "Análise de dados", "Linguagem R"],
  },
  {
    id: "seguranca",
    image: "/illustrations/Cadeado Cibernético em Microchip Retro.png",
    label: "IC_02 / Voluntário",
    title: "Segurança, ROP e inteligência artifical",
    subtitle: "Iniciação Científica",
    period: "1 ano",
    summary: "Segurança de software e reutilização de código.",
    description:
      "Minha iniciação científica na área de Segurança Computacional é voltada ao estudo da Programação Orientada a Retorno (Return-Oriented Programming — ROP) e à aplicação de inteligência artificial na síntese automatizada de cadeias de gadgets. A pesquisa investiga a capacidade de grandes modelos de linguagem (LLMs) de interpretar instruções de baixo nível, analisar seus efeitos colaterais e superar limitações das abordagens tradicionais. Essa experiência me permite aprofundar meus conhecimentos em arquitetura de computadores, engenharia reversa, linguagem Assembly, inteligência artificial e segurança de software. Por meio da experimentação e da investigação científica, busco compreender o funcionamento dos sistemas computacionais em suas camadas mais fundamentais, explorando novas possibilidades na interseção entre inteligência artificial e cibersegurança e contribuindo para o avanço da pesquisa nessas áreas.",
    areas: ["Segurança computacional", "Segurança de software", "Exploits", "ROP", "Arquitetura de sistemas", "Python"],
  },
];
