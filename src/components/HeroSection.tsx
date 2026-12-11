import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { getWhatsappLink, siteConfig, whatsappMessages } from "@/config/site";
import { products } from "@/data/projects";

const whatsappLink = getWhatsappLink(whatsappMessages.startProject);
const minhaObra = products[0];

const HeroSection = () => {
  return (
    <section className="pt-28 pb-14 md:pt-36 md:pb-24">
      <div className="container mx-auto px-6 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-6 animate-fade-up">
          <h1 className="text-4xl md:text-5xl lg:text-[3.4rem] leading-[1.1] font-semibold mb-6">
            Sistemas web e apps Android feitos para o jeito que sua empresa trabalha
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl">
            Criamos sistemas, apps e automações sob medida, do levantamento à publicação na loja. De Aracaju para
            empresas de todo o Brasil.
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="solid-button inline-flex items-center justify-center rounded-md min-h-[52px] px-7 text-base"
            >
              Falar no WhatsApp
              <ArrowRight className="ml-2 w-5 h-5" aria-hidden="true" />
            </a>
            <Link
              to={siteConfig.links.portfolio}
              className="inline-flex items-center min-h-[44px] text-foreground underline underline-offset-4 decoration-border hover:decoration-primary"
            >
              Ver projetos →
            </Link>
          </div>

          <p className="mt-8 text-sm text-muted-foreground">
            Em produção: {minhaObra.title} (publicado na Google Play), AuraQuiz e AuraEdu.
          </p>
        </div>

        <div className="lg:col-span-6">
          <figure className="rounded-lg border border-border bg-card overflow-hidden">
            <div className="flex items-center gap-1.5 px-4 h-9 border-b border-border" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-border" />
              <span className="w-2.5 h-2.5 rounded-full bg-border" />
              <span className="w-2.5 h-2.5 rounded-full bg-border" />
            </div>
            <img
              src={minhaObra.cover}
              alt="Arte do app Minha Obra, de gestão de obras e reformas"
              width={minhaObra.coverSize.width}
              height={minhaObra.coverSize.height}
              {...({ fetchpriority: "high" } as object)}
              decoding="async"
              className="w-full h-auto block"
            />
            <figcaption className="px-4 py-3 text-sm text-muted-foreground border-t border-border">
              Minha Obra · {minhaObra.status}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
