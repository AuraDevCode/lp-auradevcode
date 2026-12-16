/** Metadados de cada página: usados pelo useSeo, pelo menu e pelo pré-render. */
export const pages = {
  home: {
    path: "/",
    label: "Início",
    title: "Aura Dev | Sistemas web, apps e automação com IA",
    description:
      "Sistemas web sob medida, apps Android e automação com inteligência artificial. Do levantamento ao app publicado na loja. Aracaju/SE, atendimento em todo o Brasil.",
    teaser: "Quem somos e o que fazemos.",
  },
  services: {
    path: "/servicos",
    label: "Serviços",
    title: "Serviços | Aura Dev",
    description: "Sistemas web sob medida, apps Android, automação com IA e integrações por API.",
    teaser: "Sistemas web, apps Android, IA e integrações.",
  },
  portfolio: {
    path: "/portfolio",
    label: "Portfólio",
    title: "Projetos e portfólio | Aura Dev",
    description:
      "Apps publicados, sistemas em produção e sites desenvolvidos pela Aura Dev, com o status real de cada projeto.",
    teaser: "Apps, sistemas e sites, com o status real de cada um.",
  },
  process: {
    path: "/como-trabalhamos",
    label: "Como trabalhamos",
    title: "Como trabalhamos | Aura Dev",
    description: "Do levantamento ao suporte: proposta por escrito, entregas semanais e o código é seu.",
    teaser: "As etapas, do levantamento ao suporte.",
  },
  contact: {
    path: "/contato",
    label: "Contato",
    title: "Contato e dúvidas | Aura Dev",
    description: "Fale com a Aura Dev por WhatsApp ou e-mail e veja respostas sobre custo, prazo, Play Store e código.",
    teaser: "WhatsApp, e-mail e as dúvidas mais comuns.",
  },
} as const;

export type PageKey = keyof typeof pages;
