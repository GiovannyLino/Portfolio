// Source: CV header and "Resumo profissional" (Oct 2026). Tagline and contact copy
// carried over from the previous version of the site.
import type { Profile } from "./types.js";

// There is no Spanish CV: Spanish visitors get the English one.
const RESUME_PT = "/Giovanny_Lino_CV_PT.pdf";
const RESUME_EN = "/Giovanny_Lino_Resume_EN.pdf";

export const profile = {
  name: "Giovanny Lino",
  fullName: "Giovanny Lino Tavares de Oliveira",
  headline: {
    en: "Developer & Software Engineer | DevOps, SRE & Infrastructure Automation",
    pt: "Desenvolvedor e Engenheiro de Software | DevOps, SRE e Automação de Infraestrutura",
    es: "Desarrollador e Ingeniero de Software | DevOps, SRE y Automatización de Infraestructura",
  },
  location: {
    en: "São Paulo, SP, Brazil",
    pt: "São Paulo, SP",
    es: "São Paulo, SP, Brasil",
  },
  tagline: {
    en: "I engineer the bridge between code and infrastructure.",
    pt: "Eu construo a ponte entre código e infraestrutura.",
    es: "Construyo el puente entre código e infraestructura.",
  },
  intro: {
    en: "Developer, software engineer and Computer Science student — experienced in programming, infrastructure automation, DevOps and AI.",
    pt: "Desenvolvedor, engenheiro de software e estudante de Ciência da Computação — com experiência em programação, automação de infraestrutura, DevOps e IA.",
    es: "Desarrollador, ingeniero de software y estudiante de Ciencias de la Computación — con experiencia en programación, automatización de infraestructura, DevOps e IA.",
  },
  about: {
    en: [
      [
        "I'm a ",
        { text: "developer and software engineer", tone: "strong" },
        " and a ",
        { text: "Computer Science student", tone: "strong" },
        ", experienced in programming, infrastructure automation and observability, including supporting mission-critical telecom carrier environments at Logicalis.",
      ],
      [
        "My experience spans Linux, containers (Docker and Podman), Infrastructure as Code (Ansible and Terraform), CI/CD pipelines, AWS and observability. I also build with ",
        { text: "generative AI", tone: "accent" },
        ": ",
        { text: "LLM", tone: "accent" },
        " integrations and ",
        { text: "AI agents", tone: "accent" },
        " with tool calling, like Gio.AI, this portfolio's assistant.",
      ],
      [
        "I program in Python, TypeScript/JavaScript, Node.js, Java and SQL, and apply software engineering practices day to day: clean, typed code, automated tests, Git versioning, code review and layered architecture, in REST APIs, web applications (React, Angular, Spring Boot), automation and internal tooling. My goal is to work as a ",
        { text: "Software Engineer or DevOps/SRE Engineer", tone: "accent" },
        ", bringing together development, automation, reliability and continuous delivery.",
      ],
    ],
    pt: [
      [
        "Sou ",
        { text: "desenvolvedor e engenheiro de software", tone: "strong" },
        " e ",
        { text: "estudante de Ciência da Computação", tone: "strong" },
        ", com experiência em programação, automação de infraestrutura e observabilidade, incluindo a sustentação de ambientes críticos de operadoras de telecomunicações na Logicalis.",
      ],
      [
        "Tenho experiência com Linux, containers (Docker e Podman), Infrastructure as Code (Ansible e Terraform), pipelines de CI/CD, AWS e observabilidade. Também desenvolvo soluções com ",
        { text: "IA generativa", tone: "accent" },
        ": integrações com ",
        { text: "LLMs", tone: "accent" },
        " e ",
        { text: "agentes de IA", tone: "accent" },
        " com tool calling, como o Gio.AI, o assistente deste portfólio.",
      ],
      [
        "Programo em Python, TypeScript/JavaScript, Node.js, Java e SQL e aplico práticas de engenharia de software no dia a dia: código limpo e tipado, testes automatizados, versionamento com Git, code review e arquitetura em camadas, em APIs REST, aplicações web (React, Angular, Spring Boot), automações e ferramentas internas. Meu objetivo é atuar como ",
        { text: "Engenheiro de Software ou DevOps/SRE", tone: "accent" },
        ", unindo desenvolvimento, automação, confiabilidade e entrega contínua.",
      ],
    ],
    es: [
      [
        "Soy ",
        { text: "desarrollador e ingeniero de software", tone: "strong" },
        " y ",
        { text: "estudiante de Ciencias de la Computación", tone: "strong" },
        ", con experiencia en programación, automatización de infraestructura y observabilidad, incluido el soporte de entornos críticos de operadoras de telecomunicaciones en Logicalis.",
      ],
      [
        "Tengo experiencia con Linux, contenedores (Docker y Podman), Infraestructura como Código (Ansible y Terraform), pipelines de CI/CD, AWS y observabilidad. También desarrollo soluciones con ",
        { text: "IA generativa", tone: "accent" },
        ": integraciones con ",
        { text: "LLMs", tone: "accent" },
        " y ",
        { text: "agentes de IA", tone: "accent" },
        " con tool calling, como Gio.AI, el asistente de este portafolio.",
      ],
      [
        "Programo en Python, TypeScript/JavaScript, Node.js, Java y SQL, y aplico prácticas de ingeniería de software en el día a día: código limpio y tipado, pruebas automatizadas, versionado con Git, code review y arquitectura en capas, en APIs REST, aplicaciones web (React, Angular, Spring Boot), automatizaciones y herramientas internas. Mi objetivo es trabajar como ",
        { text: "Ingeniero de Software o DevOps/SRE", tone: "accent" },
        ", uniendo desarrollo, automatización, confiabilidad y entrega continua.",
      ],
    ],
  },
  careerGoal: {
    en: "To work as a Software Engineer or DevOps/SRE Engineer, bringing together development, automation, reliability, continuous delivery and Infrastructure as Code.",
    pt: "Atuar como Engenheiro de Software ou DevOps/SRE, unindo desenvolvimento, automação, confiabilidade, entrega contínua e Infrastructure as Code.",
    es: "Trabajar como Ingeniero de Software o DevOps/SRE, uniendo desarrollo, automatización, confiabilidad, entrega continua e Infraestructura como Código.",
  },
  availability: {
    en: "I'm open to new opportunities in software engineering, DevOps and SRE, and always happy to talk about development, automation and AI. Whether you have a role, a project idea, or just want to say hi — my inbox is always open!",
    pt: "Estou disponível para novas oportunidades em engenharia de software, DevOps e SRE, e sempre disposto a conversar sobre desenvolvimento, automação e IA. Se você tem uma vaga, uma ideia de projeto, ou só quer dar um oi — minha inbox está sempre aberta!",
    es: "Estoy disponible para nuevas oportunidades en ingeniería de software, DevOps y SRE, y siempre dispuesto a conversar sobre desarrollo, automatización e IA. Si tienes una vacante, una idea de proyecto, o solo quieres saludar — ¡mi inbox está siempre abierta!",
  },
  languages: [
    { name: { en: "Portuguese", pt: "Português", es: "Portugués" }, level: { en: "Native", pt: "Nativo", es: "Nativo" } },
    { name: { en: "English", pt: "Inglês", es: "Inglés" }, level: { en: "Advanced", pt: "Avançado", es: "Avanzado" } },
    {
      name: { en: "Spanish", pt: "Espanhol", es: "Español" },
      level: { en: "Intermediate", pt: "Intermediário", es: "Intermedio" },
    },
    { name: { en: "French", pt: "Francês", es: "Francés" }, level: { en: "Basic", pt: "Básico", es: "Básico" } },
  ],
  links: {
    email: "giovannylino9@gmail.com",
    github: "https://github.com/GiovannyLino",
    linkedin: "https://www.linkedin.com/in/giovanny-lino/",
    resume: { en: RESUME_EN, pt: RESUME_PT, es: RESUME_EN },
  },
} as const satisfies Profile;
