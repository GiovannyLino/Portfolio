// Curated answers in the assistant's voice (third person). Facts are interpolated from the
// other files so the FAQ cannot drift from the CV. Also the chat's offline fallback.
import { certifications, education } from "./education.js";
import { profile } from "./profile.js";
import { allExperience, featuredProjects } from "./queries.js";
import type { FaqEntry, Language, Localized } from "./types.js";
import { formatPeriod, localize } from "./utils.js";

const perLanguage = (build: (lang: Language) => string): Localized => ({
  en: build("en"),
  pt: build("pt"),
  es: build("es"),
});

const [latest, previous] = allExperience;
const [degree, technical] = education;

export const faq = [
  {
    id: "who",
    question: { en: "Who is Giovanny?", pt: "Quem é o Giovanny?", es: "¿Quién es Giovanny?" },
    answer: {
      en: `Giovanny Lino is a developer and software engineer and a Computer Science student at USCS. He codes in Python, TypeScript/JavaScript, Node.js, Java and SQL and works on infrastructure automation, DevOps/SRE and AI. Most recently he was a ${latest.role.en} at ${latest.company}, supporting mission-critical telecom carrier environments.`,
      pt: `Giovanny Lino é desenvolvedor e engenheiro de software e estudante de Ciência da Computação na USCS. Ele programa em Python, TypeScript/JavaScript, Node.js, Java e SQL e atua com automação de infraestrutura, DevOps/SRE e IA. Sua experiência mais recente foi como ${latest.role.pt} na ${latest.company}, sustentando ambientes críticos de operadoras de telecomunicações.`,
      es: `Giovanny Lino es desarrollador e ingeniero de software y estudiante de Ciencias de la Computación en la USCS. Programa en Python, TypeScript/JavaScript, Node.js, Java y SQL y trabaja con automatización de infraestructura, DevOps/SRE e IA. Su experiencia más reciente fue como ${latest.role.es} en ${latest.company}, dando soporte a entornos críticos de operadoras de telecomunicaciones.`,
    },
    keywords: ["who", "quem", "quien", "about", "sobre", "perfil", "profile", "summary", "resumo", "resumen"],
    section: "about",
  },
  {
    id: "programming",
    question: {
      en: "Which programming languages does he use?",
      pt: "Com quais linguagens ele programa?",
      es: "¿Con qué lenguajes programa?",
    },
    answer: {
      en: "He codes in Python, TypeScript/JavaScript, Node.js, Java and SQL, with React, Angular and Spring Boot on the web side. He applies software engineering practices day to day: typed code, automated tests, Git and code review, and layered architecture, in REST APIs, web applications, automation and internal tooling. This portfolio and Gio.AI are examples.",
      pt: "Ele programa em Python, TypeScript/JavaScript, Node.js, Java e SQL, com React, Angular e Spring Boot no desenvolvimento web. Aplica práticas de engenharia de software no dia a dia: código tipado, testes automatizados, Git e code review e arquitetura em camadas, em APIs REST, aplicações web, automações e ferramentas internas. Este portfólio e o Gio.AI são exemplos.",
      es: "Programa en Python, TypeScript/JavaScript, Node.js, Java y SQL, con React, Angular y Spring Boot en el desarrollo web. Aplica prácticas de ingeniería de software en el día a día: código tipado, pruebas automatizadas, Git y code review y arquitectura en capas, en APIs REST, aplicaciones web, automatizaciones y herramientas internas. Este portafolio y Gio.AI son ejemplos.",
    },
    keywords: ["programming", "programação", "programacion", "programa", "code", "código", "codigo", "developer", "desenvolvedor", "desarrollador", "software", "engineer", "engenheiro", "ingeniero", "language", "languages", "linguagem", "linguagens", "lenguaje", "lenguajes", "python", "typescript", "javascript", "java"],
    section: "skills",
  },
  {
    id: "logicalis",
    question: {
      en: `What did he do at ${latest.company}?`,
      pt: `O que ele fez na ${latest.company}?`,
      es: `¿Qué hizo en ${latest.company}?`,
    },
    answer: {
      en: `He was a ${previous.role.en} (${formatPeriod(previous.period, "en")}), building network automation with Ansible and NetBox, and then a ${latest.role.en} (${formatPeriod(latest.period, "en")}), supporting telecom carrier environments: availability, performance and SLA compliance, automation with Ansible and Python, REST API integrations, monitoring and L2/L3 incident troubleshooting following ITIL.`,
      pt: `Ele foi ${previous.role.pt} (${formatPeriod(previous.period, "pt")}), construindo automações de rede com Ansible e NetBox, e depois ${latest.role.pt} (${formatPeriod(latest.period, "pt")}), sustentando ambientes de operadoras de telecomunicações: disponibilidade, desempenho e SLA, automação com Ansible e Python, integrações via APIs REST, monitoramento e troubleshooting de incidentes N2/N3 seguindo ITIL.`,
      es: `Fue ${previous.role.es} (${formatPeriod(previous.period, "es")}), construyendo automatizaciones de red con Ansible y NetBox, y luego ${latest.role.es} (${formatPeriod(latest.period, "es")}), dando soporte a entornos de operadoras de telecomunicaciones: disponibilidad, rendimiento y SLA, automatización con Ansible y Python, integraciones vía APIs REST, monitoreo y troubleshooting de incidentes N2/N3 según ITIL.`,
    },
    keywords: ["logicalis", "job", "work", "trabalho", "trabajo", "role", "cargo", "puesto", "experience", "experiencia", "analyst", "analista"],
    section: "experience",
  },
  {
    id: "ai",
    question: {
      en: "Does he work with AI and LLMs?",
      pt: "Ele trabalha com IA e LLMs?",
      es: "¿Trabaja con IA y LLMs?",
    },
    answer: {
      en: "Yes. He built Gio.AI, this portfolio's assistant: an LLM agent (Google Gemini) with tool calling that searches the site's content, moves around the page and streams its answers. He also holds Cisco's Black Belt AIOps certification.",
      pt: "Sim. Ele construiu o Gio.AI, o assistente deste portfólio: um agente com LLM (Google Gemini) e tool calling que busca no conteúdo do site, navega pela página e responde em streaming. Ele também tem a certificação Black Belt AIOps da Cisco.",
      es: "Sí. Construyó Gio.AI, el asistente de este portafolio: un agente con LLM (Google Gemini) y tool calling que busca en el contenido del sitio, navega por la página y responde en streaming. También tiene la certificación Black Belt AIOps de Cisco.",
    },
    keywords: ["ai", "ia", "llm", "llms", "agent", "agents", "agente", "agentes", "gemini", "gpt", "chatbot", "artificial", "inteligencia", "prompt", "genai"],
    section: "projects",
    projectId: "gio-ai-assistant",
  },
  {
    id: "observability",
    question: {
      en: "Which observability tools does he work with?",
      pt: "Com quais ferramentas de observabilidade ele trabalha?",
      es: "¿Con qué herramientas de observabilidad trabaja?",
    },
    answer: {
      en: "Mainly Splunk and ThousandEyes: dashboards, searches and alerts, event correlation and root cause analysis (RCA) for telecom customer services. His skills also include Power BI and Metabase, and he holds Cisco's Black Belt AIOps certification.",
      pt: "Principalmente Splunk e ThousandEyes: dashboards, buscas e alertas, correlação de eventos e análise de causa raiz (RCA) para serviços de clientes telecom. As competências dele também incluem Power BI e Metabase, e ele tem a certificação Black Belt AIOps da Cisco.",
      es: "Principalmente Splunk y ThousandEyes: dashboards, búsquedas y alertas, correlación de eventos y análisis de causa raíz (RCA) para servicios de clientes telecom. Sus habilidades también incluyen Power BI y Metabase, y tiene la certificación Black Belt AIOps de Cisco.",
    },
    keywords: ["observability", "observabilidade", "observabilidad", "monitoring", "monitoramento", "monitoreo", "splunk", "thousandeyes", "dashboards", "alerts", "alertas"],
    section: "experience",
  },
  {
    id: "network-automation",
    question: {
      en: "What has he automated with Ansible?",
      pt: "O que ele já automatizou com Ansible?",
      es: "¿Qué ha automatizado con Ansible?",
    },
    answer: {
      en: "Switch and router configuration (playbooks, roles, dynamic inventory and Jinja2 templates); a pipeline that uses NetBox as source of truth to drive Ansible and provision devices in the monitoring platform via REST API; and PoC environment provisioning in PoC-in-a-Box. He validates automation in PNETLab and Containerlab labs before it reaches production.",
      pt: "Configuração de switches e roteadores (playbooks, roles, inventário dinâmico e templates Jinja2); um pipeline que usa o NetBox como source of truth para guiar o Ansible e provisionar dispositivos na plataforma de monitoramento via API REST; e o provisionamento de ambientes de PoC no PoC-in-a-Box. Ele valida as automações em laboratórios PNETLab e Containerlab antes de chegarem à produção.",
      es: "Configuración de switches y routers (playbooks, roles, inventario dinámico y plantillas Jinja2); un pipeline que usa NetBox como source of truth para guiar a Ansible y aprovisionar dispositivos en la plataforma de monitoreo vía API REST; y el aprovisionamiento de entornos de PoC en PoC-in-a-Box. Valida las automatizaciones en laboratorios PNETLab y Containerlab antes de llevarlas a producción.",
    },
    keywords: ["ansible", "automation", "automacao", "automatizacion", "netbox", "network", "rede", "red", "iac", "playbooks"],
    section: "projects",
    projectId: "netbox-ansible-pipeline",
  },
  {
    id: "featured-projects",
    question: {
      en: "What are his main projects?",
      pt: "Quais são os principais projetos dele?",
      es: "¿Cuáles son sus principales proyectos?",
    },
    answer: perLanguage((lang) => {
      const titles = featuredProjects.map((project) => localize(project.title, lang)).join("; ");
      const lead = { en: "His featured projects are", pt: "Os projetos em destaque são", es: "Sus proyectos destacados son" };
      return `${lead[lang]}: ${titles}.`;
    }),
    keywords: ["projects", "projetos", "proyectos", "portfolio", "built", "construiu", "construyo"],
    section: "projects",
  },
  {
    id: "education",
    question: { en: "Where does he study?", pt: "Onde ele estuda?", es: "¿Dónde estudia?" },
    answer: {
      en: `He is pursuing a ${degree.degree.en} at ${degree.institution} (${degree.period.start}–${degree.period.end}) and holds a ${technical.degree.en} from ${technical.institution} (${technical.period.start}–${technical.period.end}).`,
      pt: `Ele cursa ${degree.degree.pt} na ${degree.institution} (${degree.period.start}–${degree.period.end}) e é ${technical.degree.pt} pelo ${technical.institution} (${technical.period.start}–${technical.period.end}).`,
      es: `Cursa la ${degree.degree.es} en la ${degree.institution} (${degree.period.start}–${degree.period.end}) y es ${technical.degree.es} por el ${technical.institution} (${technical.period.start}–${technical.period.end}).`,
    },
    keywords: ["education", "formacao", "formacion", "university", "universidade", "universidad", "degree", "graduacao", "college", "faculdade", "uscs", "senai"],
    section: "education",
  },
  {
    id: "certifications",
    question: {
      en: "Which certifications does he have?",
      pt: "Quais certificações ele tem?",
      es: "¿Qué certificaciones tiene?",
    },
    answer: perLanguage((lang) => {
      const list = certifications.map((cert) => `${cert.name} (${cert.issuer}, ${cert.year})`).join("; ");
      const lead = { en: "He holds", pt: "Ele possui", es: "Tiene" };
      return `${lead[lang]}: ${list}.`;
    }),
    keywords: ["certifications", "certificacoes", "certificaciones", "certified", "certificado", "iquall", "aws", "cisco"],
    section: "education",
  },
  {
    id: "availability",
    question: {
      en: "Is he open to new opportunities?",
      pt: "Ele está aberto a novas oportunidades?",
      es: "¿Está abierto a nuevas oportunidades?",
    },
    answer: {
      en: `Yes, he says he is open to new opportunities. Career goal: ${profile.careerGoal.en}`,
      pt: `Sim, ele está aberto a novas oportunidades. Objetivo de carreira: ${profile.careerGoal.pt}`,
      es: `Sí, está abierto a nuevas oportunidades. Objetivo profesional: ${profile.careerGoal.es}`,
    },
    keywords: ["hiring", "hire", "contratar", "vaga", "vacante", "job", "opportunity", "oportunidade", "oportunidad", "available", "disponivel", "disponible"],
    section: "contact",
  },
  {
    id: "contact",
    question: {
      en: "How can I contact him?",
      pt: "Como entro em contato com ele?",
      es: "¿Cómo puedo contactarlo?",
    },
    answer: {
      en: `By email at ${profile.links.email}, on LinkedIn (${profile.links.linkedin}) or GitHub (${profile.links.github}). His resume can be downloaded from the site.`,
      pt: `Por email em ${profile.links.email}, pelo LinkedIn (${profile.links.linkedin}) ou pelo GitHub (${profile.links.github}). O currículo pode ser baixado no site.`,
      es: `Por email en ${profile.links.email}, en LinkedIn (${profile.links.linkedin}) o en GitHub (${profile.links.github}). Su currículum se puede descargar en el sitio.`,
    },
    keywords: ["contact", "contato", "contacto", "falar", "conversar", "hablar", "talk", "reach", "email", "mail", "linkedin", "github", "resume", "curriculo", "curriculum", "cv"],
    section: "contact",
  },
  {
    id: "languages",
    question: {
      en: "Which languages does he speak?",
      pt: "Quais idiomas ele fala?",
      es: "¿Qué idiomas habla?",
    },
    answer: perLanguage((lang) =>
      profile.languages.map((spoken) => `${spoken.name[lang]} (${spoken.level[lang].toLowerCase()})`).join(", ") + ".",
    ),
    keywords: ["languages", "idiomas", "english", "ingles", "spanish", "espanhol", "espanol", "french", "frances", "speak", "fala", "habla"],
    section: "about",
  },
] as const satisfies readonly FaqEntry[];
