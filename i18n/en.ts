import type { Dictionary } from "./pt-BR";

export const en: Dictionary = {
  metadata: {
    title: "Matheus Rattes | Portfolio",
    description:
      "The personal portfolio of Matheus Rattes, currently in development.",
  },
  preferences: { darkTheme: "Dark theme", english: "English language" },
  navigation: {
    inicio: "Home",
    sobre: "About",
    formacao: "Education",
    projetos: "Projects",
    certificacoes: "Certifications",
    contato: "Contact",
    label: "Main navigation",
    soon: "Coming soon",
  },
  dialog: { close: "Close details" },
  hero: {
    label: "PERSONAL PORTFOLIO",
    subtitle: "Computing, security, and infrastructure.",
    description:
      "I graduated from the Computer Networking program at UFCI-MG (formerly CEFET-MG). I’m curious about how things work and always looking for opportunities to learn, build, and experiment.",
    projectsLabel: "Explore my work",
    artwork: {
      note: ["development", "systems", "networking", "security", "research"],
      terminal: ["computing", "networking", "security", "research", "systems"],
      interestsFile: "interests.txt",
    },
    portrait:
      "Portrait of Matheus Rattes in a black T-shirt, looking to the side",
  },
  about: {
    chapter: "ABOUT ME",
    titleFirst: "Passionate about",
    titleLast: "technology",
    paragraphs: [
      "I’ve been fascinated by computing and how technology works since childhood. That curiosity led me to explore both hardware and software, from the physical components of a computer to the logic behind each program.",
      "Today, that curiosity drives my interest in software development, computer security, and network infrastructure. I’m looking for opportunities to learn and work in IT.",
    ],
    resume: "Download CV",
  },
  education: {
    title: "Education",
    subtitle: "Knowledge and skills",
    research: "Research experience",
    languages: "Languages",
    languagesFile: "languages.txt",
    languagesComment: "Programming languages",
    languagesPrompt: "always_learning",
    languagesCaption: "KNOWLEDGE STACK",
    areas: "Areas of study",
    readMore: "Read more",
    explore: "Explore",
    entries: {
      redes: {
        label: "Academic education",
        title: "Computer Networking",
        subtitle: "High school with integrated technical training",
        period: "2024 — 2026",
        description:
          "My Computer Networking program at UFCI-MG went beyond technical training. I worked on team programming projects, took part in technical visits, and saw how classroom concepts apply in practice. These experiences helped me grow personally, academically, and professionally. They broadened my perspective and strengthened my teamwork, critical thinking, independence, and problem-solving skills. The program prepared me for the workplace and made me even more curious about computing and how technology can turn ideas into practical solutions.",
        areas: [
          "Network infrastructure",
          "Operating systems",
          "Security",
          "Data",
          "Web programming",
          "Programming logic",
          "Hardware",
          "Internet",
        ],
      },
      estatistica: {
        label: "IC_01 / Volunteer",
        title: "Statistics and Data",
        subtitle: "Student research",
        period: "1 year",
        summary: "Research, statistical analysis, and R.",
        description:
          "My statistics research focuses on educational data from UFCI-MG’s admissions processes between 2018 and 2024. Using R and statistical analysis, the study looks for patterns in performance, trends, and educational disparities. Working with real data has helped me deepen my understanding of programming, statistics, and research methods while developing a more analytical perspective on social issues. Through this work, I want to understand how technology and data science can turn information into insights that support institutional decisions and improve education.",
        areas: ["Statistics", "Data analysis", "R programming"],
      },
      seguranca: {
        label: "IC_02 / Volunteer",
        title: "Security, ROP, and artificial intelligence",
        subtitle: "Student research",
        period: "1 year",
        summary: "Software security and code reuse.",
        description:
          "My computer security research focuses on return-oriented programming (ROP) and the use of artificial intelligence in automated gadget-chain synthesis. The study examines how large language models (LLMs) interpret low-level instructions, analyze their side effects, and address limitations in traditional approaches. This work has deepened my understanding of computer architecture, reverse engineering, assembly language, artificial intelligence, and software security. Through research and experimentation, I aim to better understand how computer systems work at their lowest levels and contribute to research at the intersection of AI and cybersecurity.",
        areas: [
          "Computer security",
          "Software security",
          "Exploits",
          "ROP",
          "Systems architecture",
          "Python",
        ],
      },
    },
    technologies: {
      c: "Low-level programming",
      java: "Object-oriented programming",
      javascript: "Web development",
      python: "Scripting and automation",
      r: "Statistics and data analysis",
      html: "Web page structure",
      css: "Styling and interfaces",
    },
  },
  projects: {
    title: "Projects",
    subtitle: "Applications, research, and experiments",
    carousel: "Featured projects",
    list: "Project list",
    previous: "Previous group of projects",
    next: "Next group of projects",
    groups: "Project groups",
    goToGroup: "Go to group {group}",
    singleStatus: "Project {first} of {total}",
    groupStatus: "Projects {first} to {last} of {total}",
    label: "Project",
    view: "View details for {name}",
    detailsFor: "Details for {name}",
    details: "Details",
    objectives: "Objectives",
    technologies: "Technologies used",
    githubUnavailable: "GitHub unavailable",
    repositoryUnavailable: "Repository unavailable",
    entries: {
      "car-station": {
        summary:
          "An automotive website built as my first web programming project to explore the fundamentals of HTML and CSS.",
        description: [
          "My team built Car Station early in my Computer Networking program as our first assignment for Web Programming. It gave me hands-on experience structuring pages with HTML and styling them with CSS.",
          "We created a site for automotive enthusiasts, with content on brands, engines, vehicle categories, and motorsports.",
          "The project was my starting point in web programming and helped me develop technical, creative, and teamwork skills.",
        ],
        objectives: [
          "Practice web programming fundamentals with HTML and CSS.",
        ],
        features: [
          "Multi-page automotive website.",
          "Navigation across content categories.",
          "Custom CSS styling.",
          "JavaScript interactions and animations.",
          "Collaborative development.",
        ],
      },
      "laboratorio-lp": {
        summary:
          "Java implementations and exercises covering algorithms, object-oriented programming, and data structures.",
        description: [
          "Laboratório LP brings together practical assignments from my Programming Lab course, where I built on and consolidated my Java skills.",
          "I solved computational problems, implemented algorithms, and built lists, queues, stacks, deques, and dictionaries using both array-based and linked representations.",
          "The project also covered abstraction, encapsulation, inheritance, interfaces, and polymorphism, along with exception handling and unit testing with JUnit.",
          "The work strengthened my programming logic and problem-solving skills and taught me how to organize and maintain code for more complex applications.",
        ],
        objectives: [
          "Build proficiency in using Java to solve computational problems.",
        ],
        features: [
          "Algorithms and data structures.",
          "Object-oriented programming.",
          "Computational problem solving.",
          "Interfaces and abstract classes.",
          "Exception handling.",
          "Unit testing.",
        ],
      },
      campimove: {
        summary:
          "A full-stack campus transportation app that brings together Java, web development, and databases to serve the student community.",
        description: [
          "My team built CampiMove to improve transportation for the CEFET-MG community by making campus transit information and other travel options easier to find.",
          "The project gave me a practical way to apply my Java skills while integrating back-end development with a web interface and a relational database.",
          "We used Spring Boot for the back end, Next.js and TypeScript for the front end, PostgreSQL for data storage, and Docker for the runtime environment.",
          "Features include bus schedules, management of alternative transportation options, user authentication, passenger-driver messaging, incident reporting, and administration tools.",
          "I also gained experience in team software development, from gathering requirements and defining business rules to writing use cases and planning work in sprints.",
        ],
        objectives: [
          "Improve access to campus transit information and other travel options at CEFET-MG.",
        ],
        docker: "Docker and Docker Compose",
        features: [
          "Full-stack architecture.",
          "Integration across the front end, REST API, and database.",
          "Authentication and user management.",
          "Email verification.",
          "Campus bus schedules.",
          "Alternative transportation management.",
          "Messaging, reviews, and incident reporting.",
          "Admin dashboards.",
          "Containerized runtime.",
        ],
      },
      medusa: {
        title: "Medusa - Brute Force Attack",
        summary:
          "A hands-on Santander Bootcamp lab on network service security and protection against unauthorized access.",
        description: [
          "A hands-on cybersecurity project developed during DIO’s Santander Bootcamp – Cybersecurity from Zero to Practice, using Kali Linux and Metasploitable 2 in a controlled virtual environment.",
          "The project covers network service reconnaissance, authentication auditing, vulnerability analysis, and the study of brute-force techniques. It also explores ways to prevent and protect against unauthorized access.",
        ],
        objectives: [
          "Assess authentication security in network services.",
          "Study ways to prevent unauthorized access.",
        ],
        features: [
          "Network service reconnaissance.",
          "Authentication auditing and vulnerability analysis.",
          "Study of brute-force techniques in a controlled virtual environment.",
        ],
      },
      "malware-attacks": {
        summary:
          "A Santander Bootcamp project on ransomware, keyloggers, and ways to protect against them.",
        description: [
          "An educational cybersecurity project developed during the Santander Bootcamp to study malware, including ransomware and keyloggers, in a controlled environment.",
          "The project explores cryptography, information security, and how digital threats behave, with a focus on understanding the risks and how to prevent and protect against them.",
        ],
        objectives: [
          "Understand how malware behaves and study ways to prevent and protect against it.",
        ],
        features: [
          "Study of ransomware and keyloggers in a controlled environment.",
          "Cryptography and information security concepts.",
        ],
      },
    },
  },
  certifications: {
    title: "Certifications",
    subtitle: "Knowledge, achievements, and ongoing learning.",
    documents: "Documents",
    previous: "Previous: {name}",
    next: "Next: {name}",
    label: "Certificate",
    declaration: "Statement of participation",
    view: "View certificate",
    viewDeclaration: "View statement",
    openPdf: "Open original PDF",
    previewAlt: "Document preview: {name}",
    hours: "Course hours: {hours}",
    swipe: "Swipe to browse",
    select: "Select a document",
    indicator: "Document {index}: {name}",
    status: "Document {index} of {total}: {name}",
    entries: {
      "programacao-101": {
        name: "Programming 101",
        institution:
          "Federal University of Minas Gerais (UFMG) — Institute of Exact Sciences",
        date: "July 27–31, 2026",
        description:
          "This introductory university extension course broadened my computing knowledge and strengthened my foundation in software development.",
      },
      "ic-estatistica-e-dados": {
        name: "Student Research in Statistics and Data",
        institution: "CEFET-MG",
        date: "March 2025 to February 2026",
        modality: "Volunteer student research",
        description:
          "I took part in a student research project analyzing the profiles of applicants to CEFET-MG’s technical high school programs. The experience helped me develop skills in scientific research, data analysis, and statistical interpretation.",
      },
      "ic-seguranca-rop-e-ia": {
        name: "Student Research in Security, ROP, and Artificial Intelligence",
        institution:
          "Federal University of Science and Innovation of Minas Gerais (UFCI-MG)",
        date: "March 2026 to February 2027",
        modality: "Volunteer student research",
        status: "In progress",
        description:
          "I participate in a research project on using large language models (LLMs) to assist with Return-Oriented Programming (ROP) chain synthesis. The project focuses on semantic analysis of gadget side effects and the study of software security.",
      },
      "introducao-a-ciberseguranca": {
        name: "Introduction to Cybersecurity",
        institution: "Cisco Networking Academy / CEFET-MG",
        date: "Completed March 29, 2026",
        description:
          "This introductory course from Cisco Networking Academy helped me build a foundation in information security and understand the basics of protecting digital systems and information.",
      },
      "introducao-a-stl": {
        name: "Introduction to the C++ Standard Template Library",
        institution: "Spring School of the SBC Programming Marathon",
        date: "2024 edition, certificate issued October 27, 2025",
        description:
          "I took this introduction to the C++ Standard Template Library (STL) during the Spring School of the SBC Programming Marathon, where I strengthened my programming and computational problem-solving skills.",
      },
    },
  },
  contact: {
    titleFirst: "Connect",
    titleLast: "with me",
    email: "Email",
    unavailable: "Link unavailable.",
    availability: "Open to new opportunities",
    descriptions: {
      email: "Send me a message.",
      linkedin: "Add me to your network.",
      github: "Explore my projects.",
      whatsapp: "Chat with me directly.",
      instagram: "Follow what I’m up to.",
    },
  },
  common: { carousel: "carousel" },
  design: {
    dark: "Dark theme",
    light: "Light theme",
    palette: "Palette",
    colors: {
      background: "Background",
      surface: "Surface",
      foreground: "Text",
      primary: "Primary",
      accent: "Accent",
      border: "Border",
    },
    typography: "Typography",
    archive: "Digital archive",
    archiveDescription:
      "A notebook for computing projects, ideas, and experiments.",
    categories: "Example categories",
    featured: "Featured",
    buttons: "Example buttons",
    primary: "Primary",
    secondary: "Secondary",
    unavailable: "Unavailable",
    links: "Links",
    compare: "Compare themes",
    top: "Back to sample",
    docs: "Next.js documentation",
    description:
      "Samples of color, typography, texture, and components in light and dark themes.",
    comparison: "Theme comparison",
    grid: "Responsive grid",
    gridDescription: "One column on narrow screens and two from 768 px.",
    projectsDescription: "Experiments and work in progress.",
    notes: "Notes",
    notesDescription: "Notes on tools and processes.",
  },
};
