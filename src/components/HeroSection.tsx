import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import DotCanvas, { type DotShape } from "./DotCanvas";
import auraLogo from "@/assets/aura-logo.webp";
import { getWhatsappLink, siteConfig, whatsappMessages } from "@/config/site";

const whatsappLink = getWhatsappLink(whatsappMessages.startProject);

const shapes: DotShape[] = [
  { image: auraLogo },
  { text: "Minha Obra" },
  { text: "Meu Sergipe" },
  { text: "Pouso" },
  { text: "Finora" },
  { text: "Kalenda" },
  { text: "Aura Quiz" },
  { text: "Aura Edu" },
];

const HeroSection = () => (
  <section className="overflow-hidden">
    <div className="mx-auto max-w-[1240px] px-6 md:px-12 pt-28 pb-12 lg:min-h-[760px] grid lg:grid-cols-2 gap-6 items-center">
      <div className="relative z-10 animate-fade-up">
        <h1 className="text-5xl md:text-6xl lg:text-7xl leading-[1.02] font-medium tracking-[-0.045em] mb-7">
          Software do jeito que sua empresa trabalha.
        </h1>
        <p className="text-lg text-muted-foreground mb-9 max-w-md">
          Criamos sistemas web, apps Android e automações com IA, do levantamento à publicação. De Aracaju para todo o
          Brasil.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-grad">
            Falar no WhatsApp
            <ArrowRight className="ml-2 w-4 h-4" aria-hidden="true" />
          </a>
          <Link to={siteConfig.links.portfolio} className="btn-line">
            Ver o portfólio
          </Link>
        </div>
      </div>
      <DotCanvas shapes={shapes} className="w-full h-[320px] md:h-[440px] lg:h-[560px]" />
    </div>
  </section>
);

export default HeroSection;
