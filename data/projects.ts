export interface Project {
  id: string;
  title: string;
  summary: string;
  description: string[];
  objectives: string[];
  technologies: string[];
  features: string[];
  illustration: "car" | "code" | "bus";
  image?: string;
  githubUrl?: string;
}

export const projects: readonly Project[] = [
  {
    id: "car-station",
    title: "Car Station",
    summary:
      "Website sobre o universo automobilístico, desenvolvido como primeiro projeto de programação web, explorando os fundamentos de HTML e CSS.",
    description: [
      "O Car Station foi desenvolvido em equipe durante o início da minha formação técnica em Redes de Computadores, como primeiro trabalho da disciplina de Programação Web. O projeto teve como propósito introduzir os fundamentos do desenvolvimento de websites, proporcionando meu primeiro contato prático com a estruturação de páginas utilizando HTML e sua estilização com CSS.",
      "A proposta consistiu na criação de um portal dedicado ao universo automobilístico, reunindo conteúdos sobre marcas, motores, categorias de veículos e competições automobilísticas.",
      "Durante o desenvolvimento, contribuí diretamente para a construção da página principal, das páginas de marcas e corridas, além da estilização e implementação de pequenas interações com JavaScript.",
      "Essa experiência representou um importante ponto de partida na minha trajetória com programação web, permitindo desenvolver habilidades técnicas, criatividade e colaboração em equipe.",
    ],
    objectives: ["Praticar os fundamentos da programação web com HTML e CSS."],
    technologies: ["HTML", "CSS", "JavaScript"],
    features: [
      "Website temático com múltiplas páginas.",
      "Navegação entre diferentes categorias de conteúdo.",
      "Estilização personalizada com CSS.",
      "Interações e animações utilizando JavaScript.",
      "Desenvolvimento colaborativo.",
    ],
    illustration: "car",
  },
  {
    id: "laboratorio-lp",
    title: "Laboratório LP",
    summary:
      "Conjunto de implementações e exercícios voltados à consolidação da linguagem Java, explorando algoritmos, orientação a objetos e estruturas de dados.",
    description: [
      "O Laboratório LP reúne atividades práticas desenvolvidas ao longo da disciplina de Laboratório de Programação, com o objetivo de aprofundar e consolidar meus conhecimentos na linguagem Java.",
      "Durante esse processo, trabalhei com a resolução de problemas computacionais, implementação de algoritmos e construção de diferentes estruturas de dados, como listas, filas, pilhas, deques e dicionários, explorando tanto representações sequenciais quanto encadeadas.",
      "O projeto também proporcionou o aprofundamento em conceitos de programação orientada a objetos, incluindo abstração, encapsulamento, herança, interfaces e polimorfismo, além do tratamento de exceções e da utilização de testes unitários com JUnit.",
      "Essa experiência foi fundamental para fortalecer minha lógica de programação, minha capacidade de resolução de problemas e minha compreensão sobre a organização e a qualidade do código, estabelecendo uma base sólida para o desenvolvimento de aplicações mais complexas.",
    ],
    objectives: [
      "Consolidar o uso de Java na resolução de problemas computacionais.",
    ],
    technologies: ["Java 17", "Maven", "JUnit 5"],
    features: [
      "Implementação de algoritmos e estruturas de dados.",
      "Programação orientada a objetos.",
      "Resolução de problemas computacionais.",
      "Implementação de interfaces e classes abstratas.",
      "Tratamento de exceções.",
      "Desenvolvimento de testes unitários.",
    ],
    illustration: "code",
  },
  {
    id: "campimove",
    title: "CampiMove",
    summary:
      "Aplicação full-stack voltada à mobilidade acadêmica, integrando Java, desenvolvimento web e bancos de dados em uma solução para a comunidade estudantil.",
    description: [
      "O CampiMove é uma aplicação desenvolvida em equipe com o propósito de melhorar a mobilidade da comunidade acadêmica do CEFET-MG, facilitando o acesso a informações sobre os transportes institucionais e alternativas de deslocamento.",
      "O projeto surgiu como uma oportunidade de aplicar, em um cenário prático, os conhecimentos adquiridos na linguagem Java, integrando o desenvolvimento de back-end com a construção de interfaces web e a utilização de bancos de dados relacionais.",
      "A aplicação foi estruturada utilizando Spring Boot no back-end, Next.js e TypeScript no front-end, PostgreSQL para persistência de dados e Docker para a organização do ambiente de execução.",
      "Entre suas funcionalidades estão a consulta de horários de ônibus, o gerenciamento de transportes alternativos, a autenticação de usuários, a comunicação entre passageiros e motoristas, o registro de ocorrências e a administração de recursos do sistema.",
      "Minha participação envolveu funcionalidades relacionadas ao cadastro de transportes alternativos e ônibus institucionais, à verificação de contas por e-mail, à denúncia de usuários e à listagem de usuários cadastrados.",
      "Além do aprofundamento técnico, o CampiMove proporcionou uma experiência mais próxima do desenvolvimento de software em equipe, envolvendo levantamento de requisitos, definição de regras de negócio, elaboração de casos de uso e organização das atividades em sprints.",
    ],
    objectives: [
      "Melhorar o acesso a informações sobre transportes e alternativas de deslocamento no CEFET-MG.",
    ],
    technologies: [
      "Java 21",
      "Spring Boot",
      "Spring Security",
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Flyway",
      "Docker e Docker Compose",
      "Maven",
    ],
    features: [
      "Arquitetura full-stack.",
      "Integração entre front-end, API REST e banco de dados.",
      "Autenticação e gerenciamento de usuários.",
      "Verificação de contas por e-mail.",
      "Consulta de horários de ônibus institucionais.",
      "Gerenciamento de transportes alternativos.",
      "Sistema de mensagens, avaliações e ocorrências.",
      "Painéis administrativos.",
      "Ambiente de execução conteinerizado.",
    ],
    illustration: "bus",
    githubUrl: "https://github.com/rattes-matheus/CampiMove",
  },
];
