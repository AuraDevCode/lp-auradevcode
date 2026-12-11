export const siteConfig = {
  company: {
    name: "Aura Dev",
    tagline: "Sistemas, apps e automação. Aracaju/SE",
    description: "Sistemas web, apps Android e automação com IA, do levantamento à publicação.",
    copyrightYear: "2026",
  },
  contact: {
    email: "contato.auradev@gmail.com",
    phoneDisplay: "+55 79 99686-7342", // TODO: confirmar número comercial
    phoneTel: "+5579996867342",
    whatsappNumber: "5579996867342", // TODO: confirmar número comercial
    location: "Aracaju, Sergipe, Brasil",
  },
  social: {
    instagram: "https://instagram.com/auradev.io",
  },
  links: {
    website: "https://auradevcode.com.br",
    portfolio: "/portfolio",
    sections: {
      services: "/#servicos",
      process: "/#como-trabalhamos",
      faq: "/#perguntas",
      contact: "/#contato",
    },
  },
} as const;

export const getWhatsappLink = (message: string) => {
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
};

export const whatsappMessages = {
  startProject: `Olá, gostaria de conversar sobre um projeto com a ${siteConfig.company.name}.`,
  scheduleCall: `Olá, gostaria de falar com a ${siteConfig.company.name} sobre um projeto.`,
  service: {
    sistemas: "Olá, quero conversar sobre um sistema web sob medida.",
    apps: "Olá, quero conversar sobre um app Android.",
    automacao: "Olá, quero conversar sobre automação com IA.",
    integracoes: "Olá, quero conversar sobre integrações e APIs.",
  },
  project: (name: string) => `Olá, vi o projeto ${name} no portfólio e quero algo parecido.`,
} as const;
