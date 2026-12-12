import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";

export const faqs = [
  {
    question: "Quanto custa um projeto?",
    answer:
      "Depende do escopo. O que mais muda o valor: o número de telas e fluxos, as integrações (WhatsApp, pagamentos, Google Calendar), se o app será publicado na Play Store e se há dados a migrar de um sistema antigo. Depois de uma conversa sem custo, você recebe uma proposta por escrito com o que será entregue, o prazo e o valor de cada etapa.",
  },
  {
    question: "Quanto tempo leva?",
    answer:
      "Uma landing page fica pronta em poucos dias. Um sistema ou app costuma ter a primeira versão em uso entre 4 e 12 semanas, com entregas semanais no caminho.",
  },
  {
    question: "Vocês publicam o app na Play Store?",
    answer:
      "Sim. Cuidamos da conta de desenvolvedor, da ficha da loja, da política de privacidade e do envio para revisão do Google.",
  },
  {
    question: "Vocês fazem manutenção depois da entrega?",
    answer:
      "Sim. Depois da publicação, oferecemos suporte e manutenção sob demanda ou por plano mensal, conforme o que fizer mais sentido para você.",
  },
  {
    question: "O código fica com quem?",
    answer:
      "Com você. Ao final do projeto, o código-fonte e os acessos são entregues ao cliente.",
  },
];

const FaqSection = () => {
  return (
    <section className="py-14 md:py-24 border-t border-border">
      <div className="container mx-auto px-6 grid lg:grid-cols-12 gap-8 lg:gap-16">
        <h2 className="title-rule lg:col-span-4 text-3xl md:text-4xl">Antes de começar</h2>

        <Accordion type="single" collapsible className="lg:col-span-8">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`faq-${index}`} className="border-border">
              <AccordionTrigger className="text-left text-lg hover:text-primary hover:no-underline min-h-[48px]">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FaqSection;
