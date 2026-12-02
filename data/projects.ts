export interface Project {
  id: string;
  title: string;
  summary: string;
  description: string;
  objectives: string[];
  technologies: string[];
  features: string[];
  illustration:
    "security" | "statistics" | "network" | "automation" | "web" | "data";
  image?: string;
  githubUrl?: string;
}

export const projects: readonly Project[] = [
  {
    id: "crackers-rop",
    title: "Crackers / ROP",
    summary:
      "Pesquisa sobre reutilização de código (ROP) e mecanismos de proteção em software.",
    description:
      "Estudo sobre a reutilização de código e o papel das proteções de memória na segurança de software. O material reúne conceitos e registros de pesquisa para consulta.",
    objectives: ["Relacionar o modelo de memória às proteções em software."],
    technologies: ["C", "Linux"],
    features: ["Glossário de segurança de memória", "Notas de pesquisa"],
    illustration: "security",
  },
  {
    id: "estatistica-com-r",
    title: "Estatística com R",
    summary:
      "Análises exploratórias e visualizações para investigar conjuntos de dados com R.",
    description:
      "Coleção de análises que começa pela organização dos dados e termina com gráficos que ajudam a interpretar distribuições e comparar grupos.",
    objectives: ["Documentar análises que possam ser reproduzidas."],
    technologies: ["R", "ggplot2", "Quarto"],
    features: ["Tratamento de dados", "Gráficos exploratórios", "Relatórios"],
    illustration: "statistics",
  },
  {
    id: "redes-infraestrutura",
    title: "Redes & Infraestrutura",
    summary:
      "Laboratórios de redes para estudar protocolos e a comunicação entre serviços.",
    description:
      "Ambiente de estudo para observar como computadores e serviços de rede se comunicam em topologias locais. O material reúne diagramas e notas de configuração.",
    objectives: ["Entender a função dos serviços básicos em uma rede local."],
    technologies: ["Linux", "DNS", "DHCP"],
    features: [
      "Diagramas de topologia",
      "Inventário de serviços",
      "Notas de laboratório",
    ],
    illustration: "network",
  },
  {
    id: "automacao-linux",
    title: "Automação em Linux",
    summary:
      "Scripts para organizar arquivos, conferir permissões e registrar tarefas recorrentes.",
    description:
      "Conjunto de scripts voltado à administração de arquivos em Linux. Cada tarefa gera um registro com os itens verificados e as alterações realizadas.",
    objectives: ["Reduzir o trabalho manual em rotinas que se repetem."],
    technologies: ["Bash", "Linux", "systemd"],
    features: [
      "Organização de arquivos",
      "Revisão de permissões",
      "Registro de execução",
    ],
    illustration: "automation",
  },
  {
    id: "painel-de-servicos",
    title: "Painel de Serviços",
    summary:
      "Interface para consultar a disponibilidade e o histórico de serviços locais.",
    description:
      "Protótipo de painel que reúne o estado de serviços em uma única tela e exibe o horário e o resultado das verificações recentes.",
    objectives: [
      "Facilitar a leitura do estado dos serviços e de seu histórico.",
    ],
    technologies: ["TypeScript", "React", "CSS"],
    features: [
      "Visão geral dos serviços",
      "Histórico de verificações",
      "Filtro por estado",
    ],
    illustration: "web",
  },
  {
    id: "catalogo-de-dados",
    title: "Catálogo de Dados",
    summary:
      "Catálogo para localizar conjuntos de dados por origem, formato e assunto.",
    description:
      "Protótipo que reúne metadados sobre bases de estudo, incluindo origem, formato, data de atualização e campos disponíveis.",
    objectives: ["Facilitar a busca e a revisão das bases disponíveis."],
    technologies: ["Python", "SQLite", "SQL"],
    features: [
      "Cadastro de metadados",
      "Pesquisa por assunto",
      "Exportação em CSV",
    ],
    illustration: "data",
  },
];
