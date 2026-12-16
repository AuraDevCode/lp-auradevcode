import { ArrowUpRight } from "lucide-react";
import SectionHead from "./SectionHead";
import { getWhatsappLink, whatsappMessages } from "@/config/site";

const services = [
  {
    id: "servico-sistemas-web",
    title: "Sistemas web sob medida",
    description: "ERP, CRM, painéis e portais do cliente feitos para o seu processo, acessíveis de qualquer lugar.",
    tags: ["PHP", "Laravel", "React", "MySQL"],
    message: whatsappMessages.service.sistemas,
  },
  {
    id: "servico-apps",
    title: "Apps Android e web",
    description: "Apps nativos em Kotlin ou híbridos com Capacitor, com publicação na Play Store inclusa.",
    tags: ["Kotlin", "Capacitor", "Play Store"],
    message: whatsappMessages.service.apps,
  },
  {
    id: "servico-automacao",
    title: "Automação com IA",
    description: "Leitura de documentos (OCR), resumos, classificação, chatbots e agentes integrados ao seu sistema.",
    tags: ["OpenAI", "Gemini", "OCR"],
    message: whatsappMessages.service.automacao,
  },
  {
    id: "servico-integracoes",
    title: "Integrações e APIs",
    description: "WhatsApp, pagamentos, Google Calendar, webhooks e APIs para conectar os sistemas que você já usa.",
    tags: ["WhatsApp", "Asaas", "Webhooks"],
    message: whatsappMessages.service.integracoes,
  },
];

const ServicesSection = () => (
  <section className="rail">
    <SectionHead label="Serviços" title="Onde podemos ajudar" />
    <ul className="border-t border-border">
      {services.map((service) => (
        <li key={service.id} id={service.id} className="scroll-mt-24 border-b border-border last:border-b-0">
          <a
            href={getWhatsappLink(service.message)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${service.title}: conversar no WhatsApp (abre em nova aba)`}
            className="spot group grid md:grid-cols-12 gap-3 md:gap-8 px-6 md:px-12 py-8 md:py-10"
          >
            <h3 className="md:col-span-4 text-2xl font-medium tracking-tight">
              <span className="underline-grad">{service.title}</span>
            </h3>
            <div className="md:col-span-7">
              <p className="text-muted-foreground mb-3">{service.description}</p>
              <p className="mono-label text-muted-foreground">{service.tags.join(" · ")}</p>
            </div>
            <ArrowUpRight
              className="hidden md:block w-6 h-6 justify-self-end transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              aria-hidden="true"
            />
          </a>
        </li>
      ))}
    </ul>
  </section>
);

export default ServicesSection;
