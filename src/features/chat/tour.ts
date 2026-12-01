// The guided tour: six stops narrated by Gio.AI. Scripted rather than generated, so it
// works without the LLM (and its free quota); facts are interpolated from the knowledge base.
import {
  allExperience,
  certifications,
  education,
  formatYearMonth,
  latestPosition,
  profile,
  type Language,
} from "@/data/knowledge";
import type { UiAction } from "./protocol";

export interface TourStop {
  id: string;
  action: UiAction;
  /** Markdown, one or two sentences. */
  text: string;
}

const SHOWCASE_PROJECT = "gio-ai-assistant";

export function buildTour(lang: Language): TourStop[] {
  const [headlineRole] = profile.headline[lang].split(" | ");
  const role = latestPosition.role[lang];
  const company = latestPosition.company;
  const since = formatYearMonth(allExperience[allExperience.length - 1].period.start, lang);
  const lastEnd = latestPosition.period.end;
  const until = lastEnd ? formatYearMonth(lastEnd, lang) : { pt: "hoje", en: "today", es: "hoy" }[lang];
  const certCount = certifications.length;
  const certName = certifications[0].name;
  const graduation = education[0].period.end;

  const text = {
    pt: {
      about: `Este é o Giovanny: **${headlineRole}** e estudante de Ciência da Computação na USCS. Ele programa em **Python, TypeScript, Java e SQL** e trabalha com automação de infraestrutura, DevOps e IA.`,
      experience: `Na ${company}, de ${since} a ${until}, começou como estagiário e chegou a ${role}. Lá fez automação com **Ansible e Python**, integrações via APIs REST e tratou incidentes N2/N3 seguindo ITIL.`,
      projects: `Um destaque sou eu mesmo: o **Gio.AI** é um agente com **LLM e tool calling** que o Giovanny construiu. Eu busco no conteúdo do portfólio e movo a página enquanto respondo.`,
      skills: `As competências vão de **IA e LLMs** a cloud (AWS), containers (Docker, Podman) e Infrastructure as Code (Ansible, Terraform). Dica: clique numa tecnologia para me perguntar onde ele a usou.`,
      education: `Ele tem ${certCount} certificações, entre elas a **${certName}**, e cursa Ciência da Computação na USCS, com conclusão prevista para ${graduation}.`,
      contact: `É isso! Para falar com ele, baixe o currículo, chame no LinkedIn ou use o botão de e-mail. E se tiver qualquer pergunta, é só me chamar.`,
    },
    en: {
      about: `Meet Giovanny: **${headlineRole}** and a Computer Science student at USCS. He codes in **Python, TypeScript, Java and SQL** and works on infrastructure automation, DevOps and AI.`,
      experience: `At ${company}, from ${since} to ${until}, he started as an intern and became a ${role}. There he built automation with **Ansible and Python**, REST API integrations and handled L2/L3 incidents following ITIL.`,
      projects: `One highlight is me: **Gio.AI** is an agent with an **LLM and tool calling** that Giovanny built. I search the portfolio's content and move the page while I answer.`,
      skills: `His skills range from **AI and LLMs** to cloud (AWS), containers (Docker, Podman) and Infrastructure as Code (Ansible, Terraform). Tip: click any technology to ask me where he used it.`,
      education: `He holds ${certCount} certifications, including **${certName}**, and is studying Computer Science at USCS, expected to finish in ${graduation}.`,
      contact: `That's it! To talk to him, download the résumé, reach out on LinkedIn or use the email button. And if you have any question, just ask me.`,
    },
    es: {
      about: `Este es Giovanny: **${headlineRole}** y estudiante de Ciencias de la Computación en la USCS. Programa en **Python, TypeScript, Java y SQL** y trabaja con automatización de infraestructura, DevOps e IA.`,
      experience: `En ${company}, de ${since} a ${until}, empezó como pasante y llegó a ${role}. Allí hizo automatización con **Ansible y Python**, integraciones vía APIs REST y atendió incidentes N2/N3 según ITIL.`,
      projects: `Un destacado soy yo: **Gio.AI** es un agente con **LLM y tool calling** que Giovanny construyó. Busco en el contenido del portafolio y muevo la página mientras respondo.`,
      skills: `Sus habilidades van de **IA y LLMs** a cloud (AWS), contenedores (Docker, Podman) e Infraestructura como Código (Ansible, Terraform). Consejo: haz clic en cualquier tecnología para preguntarme dónde la usó.`,
      education: `Tiene ${certCount} certificaciones, entre ellas **${certName}**, y estudia Ciencias de la Computación en la USCS, con finalización prevista en ${graduation}.`,
      contact: `¡Eso es todo! Para hablar con él, descarga el currículum, escríbele en LinkedIn o usa el botón de correo. Y si tienes alguna pregunta, solo pregúntame.`,
    },
  }[lang];

  return [
    { id: "about", action: { type: "navigate", section: "about" }, text: text.about },
    { id: "experience", action: { type: "navigate", section: "experience" }, text: text.experience },
    { id: "projects", action: { type: "highlightProject", projectId: SHOWCASE_PROJECT }, text: text.projects },
    { id: "skills", action: { type: "navigate", section: "skills" }, text: text.skills },
    { id: "education", action: { type: "navigate", section: "education" }, text: text.education },
    { id: "contact", action: { type: "navigate", section: "contact" }, text: text.contact },
  ];
}
