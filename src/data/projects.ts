import minhaObraCapa from "@/assets/projetos/minha-obra-capa.webp";
import pousoCapa from "@/assets/projetos/pouso-capa.webp";
import meuSergipeCapa from "@/assets/projetos/meu-sergipe-capa.webp";
import aurafitCapa from "@/assets/projetos/aurafit-capa.webp";
import achadimCapa from "@/assets/projetos/achadim-capa.webp";
import finoraCapa from "@/assets/projetos/finora-capa.webp";
import kalendaCapa from "@/assets/projetos/kalenda-capa.webp";
import vedraCapa from "@/assets/projetos/vedra-capa.webp";
import auraquizCapa from "@/assets/projetos/auraquiz-capa.webp";
import auraeduCapa from "@/assets/projetos/auraedu-capa.webp";
import simuladorCapa from "@/assets/projetos/simulador-capa.webp";
import soulbronzeImage from "@/assets/soulbronze.webp";
import laryssaAlvesImage from "@/assets/laryssa-alves.webp";
import gatoacaiImage from "@/assets/gatoacai.webp";

export type ProjectLink = { label: string; href: string };

export type Product = {
  slug: string;
  title: string;
  category: string;
  short: string;
  status: string;
  platform: string;
  description: string;
  tags: string[];
  year: string;
  links: ProjectLink[];
  cover: string;
  coverSize: { width: number; height: number };
  /** true quando o projeto já está publicado/no ar */
  published?: boolean;
};

const COVER = { width: 800, height: 391 };

export const products: Product[] = [
  {
    slug: "minha-obra",
    category: "Gestão",
    short: "Obras e reformas: etapas, orçamentos, compras e gastos.",
    title: "Minha Obra",
    cover: minhaObraCapa,
    coverSize: COVER,
    status: "Publicado na Google Play",
    platform: "Android + Web",
    published: true,
    description:
      "Gestão de obras e reformas para quem está construindo: etapas, orçamentos, compras, gastos, mão de obra e fornecedores, com leitura de notas fiscais por OCR e modo offline.",
    tags: ["React", "Capacitor", "Node.js", "MySQL", "OCR"],
    year: "2025",
    links: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=br.com.auradevcode.obra" },
      { label: "Versão web", href: "https://obra.auradevcode.com.br/" },
    ],
  },
  {
    slug: "meu-sergipe",
    category: "Turismo",
    short: "Check-in nas cidades de Sergipe e mapa com as suas fotos.",
    title: "Meu Sergipe",
    cover: meuSergipeCapa,
    coverSize: COVER,
    status: "Publicado na Google Play",
    platform: "Android + Web",
    published: true,
    description:
      "Conheça Sergipe cidade por cidade: faça check-in nas 75 cidades e monte o seu próprio mapa de viagens com as suas fotos.",
    tags: ["PWA", "Capacitor", "Android"],
    year: "2026",
    links: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=br.com.auradevcode.meusergipe" },
      { label: "Versão web", href: "https://meusergipe.auradevcode.com.br/" },
    ],
  },
  {
    slug: "pouso",
    category: "Marketing",
    short: "Criador de landing pages com botão direto para o WhatsApp.",
    title: "Pouso",
    cover: pousoCapa,
    coverSize: COVER,
    status: "No ar",
    platform: "Web (SaaS)",
    published: true,
    description:
      "Criador de landing pages para profissionais e pequenos negócios: responda algumas perguntas, ajuste o texto clicando nele e publique a página com botão direto para o WhatsApp.",
    tags: ["SaaS", "Landing pages", "WhatsApp"],
    year: "2026",
    links: [{ label: "Acessar", href: "https://lp.auradevcode.com.br/" }],
  },
  {
    slug: "finora",
    category: "Finanças",
    short: "Finanças pessoais e da família, com importação de extratos.",
    title: "Finora",
    cover: finoraCapa,
    coverSize: COVER,
    status: "Em teste na Google Play",
    platform: "Android + Web",
    description:
      "Finanças pessoais e familiares: contas, cartões, parcelamentos, patrimônio e importação de extratos (PDF, OFX e CSV), com integração a assistentes de IA via MCP.",
    tags: ["React", "Capacitor", "Node.js", "MySQL", "IA"],
    year: "2026",
    links: [{ label: "Versão web", href: "https://finora.auradevcode.com.br/" }],
  },
  {
    slug: "kalenda",
    category: "Atendimento",
    short: "Agendamento e cobranças para clínicas e profissionais.",
    title: "Kalenda",
    cover: kalendaCapa,
    coverSize: COVER,
    status: "Em desenvolvimento",
    platform: "Web (SaaS)",
    description:
      "Agendamento para clínicas e profissionais de atendimento, com portal do cliente, anamnese, cobranças e integração com WhatsApp, Google Calendar e Asaas.",
    tags: ["Laravel", "Vue", "MySQL", "WhatsApp"],
    year: "2026",
    links: [{ label: "Acessar", href: "https://kalenda.auradevcode.com.br/" }],
  },
  {
    slug: "vedra",
    category: "Privacidade",
    short: "Bloqueio de apps com PIN ou digital, 100% offline.",
    title: "Vedra",
    cover: vedraCapa,
    coverSize: COVER,
    status: "Em revisão na Google Play",
    platform: "Android nativo",
    description:
      "Bloqueio de apps com PIN ou digital, 100% offline, sem conta e sem coleta de dados. Privacidade desde a concepção.",
    tags: ["Kotlin", "Jetpack Compose", "Android"],
    year: "2026",
    links: [{ label: "Política de privacidade", href: "https://auradevcode.github.io/vedra-app/privacidade/" }],
  },
  {
    slug: "auraquiz",
    category: "Educação",
    short: "Quizzes em estilo game show para a sala de aula.",
    title: "AuraQuiz",
    cover: auraquizCapa,
    coverSize: COVER,
    status: "MVP no ar",
    platform: "Web + Android",
    published: true,
    description: "Quizzes no estilo game show: professores criam e aplicam, alunos respondem pelo celular.",
    tags: ["React", "TanStack", "PHP", "MySQL"],
    year: "2026",
    links: [{ label: "Acessar", href: "https://quiz.auradevcode.com.br/" }],
  },
  {
    slug: "auraedu",
    category: "Educação",
    short: "Portal de cursos online com área do aluno.",
    title: "AuraEdu",
    cover: auraeduCapa,
    coverSize: COVER,
    status: "MVP no ar",
    platform: "Web",
    published: true,
    description:
      "Portal de cursos online com painel administrativo e área do aluno, com progresso e retomada da aula de onde parou.",
    tags: ["React", "PHP", "MySQL"],
    year: "2026",
    links: [{ label: "Acessar", href: "https://edu.auradevcode.com.br/" }],
  },
  {
    slug: "aurafit",
    category: "Saúde",
    short: "Treinos, dieta, hábitos e evolução em um só app.",
    title: "AuraFit",
    cover: aurafitCapa,
    coverSize: COVER,
    status: "No ar",
    platform: "Web",
    published: true,
    description: "Controle de treinos, dieta, frequência, hábitos e evolução em um app pensado para o celular.",
    tags: ["React", "Android", "Saúde"],
    year: "2026",
    links: [{ label: "Acessar", href: "https://fit.auradevcode.com.br/" }],
  },
  {
    slug: "achadim",
    category: "Casa",
    short: "Listas de compras para a casa, com alertas de preço.",
    title: "Achadim",
    cover: achadimCapa,
    coverSize: COVER,
    status: "No ar",
    platform: "Web",
    published: true,
    description: "Monte a casa pagando menos: listas compartilhadas, alertas de preço e achados dos amigos.",
    tags: ["Next.js", "TypeScript", "MySQL"],
    year: "2026",
    links: [{ label: "Acessar", href: "https://ninho.auradevcode.com.br/" }],
  },
  {
    slug: "simulador-fator-r",
    category: "Finanças",
    short: "Simples Nacional, Fator R e Reforma Tributária.",
    title: "Simulador Fator R",
    cover: simuladorCapa,
    coverSize: COVER,
    status: "Ferramenta gratuita",
    platform: "Web",
    description:
      "Calcula impostos do Simples Nacional, o Fator R e o impacto da Reforma Tributária para prestadores de serviço.",
    tags: ["JavaScript", "HTML"],
    year: "2026",
    links: [], // TODO: publicar com SSL válido e adicionar o link "Acessar"
  },
];

export type Site = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  imageSize: { width: number; height: number };
  /** Sem link enquanto o domínio/certificado não estiver corrigido */
  link?: string;
  note?: string;
};


export const sites: Site[] = [
  {
    slug: "soulbronze",
    title: "SoulBronze",
    description: "Landing page para empresa de bronzeamento, focada em conversão.",
    tags: ["Next.js", "Tailwind CSS", "SEO"],
    image: soulbronzeImage,
    imageSize: { width: 1000, height: 455 },
    link: "https://www.soulbronze.com.br/",
  },
  {
    slug: "laryssa-alves",
    title: "Laryssa Alves",
    description: "Landing page para neuropsicopedagoga, com serviços, depoimentos e contato.",
    tags: ["React", "Tailwind CSS"],
    image: laryssaAlvesImage,
    imageSize: { width: 1000, height: 432 },
    // TODO: o subdomínio laryssaalves.auradevcode.com.br serve certificado e página errados.
    // Reativar o link quando o domínio/SSL for corrigido na hospedagem.
    note: "Link em breve",
  },
  {
    slug: "gato-acai",
    title: "Gato Açaí",
    description: "Landing page de delivery de açaí, com carrinho e pedidos pelo WhatsApp.",
    tags: ["React", "Tailwind CSS", "WhatsApp"],
    image: gatoacaiImage,
    imageSize: { width: 1000, height: 454 },
    // TODO: idem — gatoacai.auradevcode.com.br com certificado inválido.
    note: "Link em breve",
  },
];
