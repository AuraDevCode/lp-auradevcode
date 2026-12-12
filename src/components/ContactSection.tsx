import { FormEvent, useState } from "react";
import { ArrowRight } from "lucide-react";
import { getWhatsappLink, siteConfig, whatsappMessages } from "@/config/site";

const projectTypes = ["Sistema web", "App Android", "Automação com IA", "Integração/API", "Landing page", "Outro"];

const fieldClass =
  "w-full rounded-md bg-card border border-input px-3 min-h-[44px] text-base text-foreground placeholder:text-muted-foreground";

export const ContactBlock = ({ heading = "Tem um projeto em mente?" }: { heading?: string }) => {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [type, setType] = useState(projectTypes[0]);
  const [details, setDetails] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const message = [
      `Olá, meu nome é ${name}.`,
      `Quero conversar sobre: ${type}.`,
      details ? `Detalhes: ${details}` : "",
      contact ? `Meu contato: ${contact}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    window.open(getWhatsappLink(message), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-10 lg:gap-20">
      <div>
        <h2 className="title-rule text-3xl md:text-5xl mb-5">{heading}</h2>
        <p className="text-lg text-muted-foreground mb-8 max-w-lg">
          Conte o que você precisa. Respondemos em até 1 dia útil e, se fizer sentido, marcamos uma conversa sem custo.
        </p>
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <a
            href={getWhatsappLink(whatsappMessages.scheduleCall)}
            target="_blank"
            rel="noopener noreferrer"
            className="solid-button inline-flex items-center justify-center rounded-md min-h-[52px] px-7 text-base"
          >
            Falar no WhatsApp
            <ArrowRight className="ml-2 w-5 h-5" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="touch-target text-foreground underline underline-offset-4 decoration-border hover:decoration-primary"
          >
            {siteConfig.contact.email}
          </a>
        </div>
        <p className="text-sm text-muted-foreground mt-4">Atendimento remoto em todo o Brasil.</p>
      </div>

      <form onSubmit={onSubmit} className="rounded-lg border border-border bg-card p-6 space-y-4">
        <p className="font-display font-semibold text-lg">Prefere escrever aqui?</p>
        <p className="text-sm text-muted-foreground -mt-2">
          Preencha e abrimos o WhatsApp com a mensagem pronta; você só precisa enviar.
        </p>
        <div>
          <label htmlFor="c-nome" className="block text-sm mb-1.5">Nome</label>
          <input id="c-nome" required value={name} onChange={(e) => setName(e.target.value)} className={fieldClass} autoComplete="name" />
        </div>
        <div>
          <label htmlFor="c-contato" className="block text-sm mb-1.5">WhatsApp ou e-mail</label>
          <input id="c-contato" value={contact} onChange={(e) => setContact(e.target.value)} className={fieldClass} autoComplete="email" />
        </div>
        <div>
          <label htmlFor="c-tipo" className="block text-sm mb-1.5">Tipo de projeto</label>
          <select id="c-tipo" value={type} onChange={(e) => setType(e.target.value)} className={fieldClass}>
            {projectTypes.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="c-desc" className="block text-sm mb-1.5">Descrição</label>
          <textarea id="c-desc" rows={3} value={details} onChange={(e) => setDetails(e.target.value)} className={`${fieldClass} py-2`} />
        </div>
        <button type="submit" className="solid-button rounded-md min-h-[48px] px-6 w-full sm:w-auto">
          Abrir conversa no WhatsApp
        </button>
      </form>
    </div>
  );
};

const ContactSection = () => (
  <section className="py-14 md:py-24 border-t border-border bg-card/40">
    <ContactBlock />
  </section>
);

export default ContactSection;
