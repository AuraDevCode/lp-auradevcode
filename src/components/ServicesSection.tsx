import { ArrowUpRight } from "lucide-react";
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

const ServicesSection = () => {
  return (
    <section className="py-14 md:py-24 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mb-10 md:mb-14">
          <h2 className="title-rule text-3xl md:text-4xl mb-4">O que a gente desenvolve</h2>
          <p className="text-muted-foreground text-lg">
            Do primeiro rascunho ao sistema rodando, com suporte depois da entrega.
          </p>
        </div>

        <ul className="border-t border-border">
          {services.map((service) => (
            <li key={service.id} id={service.id} className="scroll-mt-24 border-b border-border">
              <a
                href={getWhatsappLink(service.message)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${service.title}: conversar no WhatsApp (abre em nova aba)`}
                className="group grid md:grid-cols-12 gap-3 md:gap-8 py-7 md:py-9 hover:bg-card/60 transition-colors md:px-4 md:-mx-4 rounded-md"
              >
                <h3 className="md:col-span-4 text-xl md:text-2xl flex items-start justify-between gap-4">
                  {service.title}
                  <ArrowUpRight
                    className="w-5 h-5 mt-1 shrink-0 text-muted-foreground group-hover:text-primary md:hidden"
                    aria-hidden="true"
                  />
                </h3>
                <div className="md:col-span-7">
                  <p className="text-muted-foreground leading-relaxed mb-4">{service.description}</p>
                  <ul className="flex flex-wrap gap-2" aria-label="Tecnologias">
                    {service.tags.map((tag) => (
                      <li key={tag} className="px-3 py-1 text-sm rounded-full border border-border text-muted-foreground">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
                <ArrowUpRight
                  className="hidden md:block md:col-span-1 w-5 h-5 mt-2 justify-self-end text-muted-foreground group-hover:text-primary transition-colors"
                  aria-hidden="true"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ServicesSection;
