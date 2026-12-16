import { ArrowRight } from "lucide-react";
import { getWhatsappLink, whatsappMessages } from "@/config/site";

const SolutionSection = () => (
  <section className="rail px-6 md:px-12 py-20 md:py-36">
    <div className="max-w-3xl mx-auto">
      <h2 className="sr-only">Como pensamos</h2>
      <p className="text-2xl md:text-4xl leading-snug tracking-[-0.02em] mb-10">
        Cada sistema começa pelo jeito que sua equipe já trabalha. No Minha Obra, por exemplo, as notas fiscais são
        lidas por OCR e os gastos da obra ficam em um só lugar. Entregas toda semana, e o código é seu.
      </p>
      <a
        href={getWhatsappLink(whatsappMessages.startProject)}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-grad"
      >
        Contar o seu processo
        <ArrowRight className="ml-2 w-4 h-4" aria-hidden="true" />
      </a>
    </div>
  </section>
);

export default SolutionSection;
