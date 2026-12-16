import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { pages } from "@/config/pages";
import { getWhatsappLink, whatsappMessages } from "@/config/site";

const CtaBand = () => (
  <section className="rail px-6 md:px-12 py-20 md:py-28 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
    <h2 className="text-4xl md:text-6xl font-medium tracking-[-0.04em] leading-[1.02] max-w-2xl">
      Tem um projeto em mente?
    </h2>
    <div className="flex flex-wrap gap-3">
      <a
        href={getWhatsappLink(whatsappMessages.scheduleCall)}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-grad"
      >
        Falar no WhatsApp
        <ArrowRight className="ml-2 w-4 h-4" aria-hidden="true" />
      </a>
      <Link to={pages.contact.path} className="btn-line">
        Outras formas de contato
      </Link>
    </div>
  </section>
);

export default CtaBand;
