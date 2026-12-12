import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { getWhatsappLink, siteConfig, whatsappMessages } from "@/config/site";
import { products } from "@/data/projects";

const whatsappLink = getWhatsappLink(whatsappMessages.startProject);
const mosaic = ["minha-obra", "auraquiz", "auraedu", "kalenda"].map((slug) => products.find((p) => p.slug === slug)!);

const HeroSection = () => {
  return (
    <section className="pt-28 pb-14 md:pt-36 md:pb-24">
      <div className="container mx-auto px-6 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-6 animate-fade-up">
          <h1 className="text-4xl md:text-5xl lg:text-[3.4rem] leading-[1.1] font-semibold mb-6">
            Sistemas web e apps Android feitos para o jeito que sua empresa trabalha
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl">
            Criamos sistemas, apps e automações sob medida, do levantamento à publicação na Play Store. De Aracaju para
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

        </div>

        <div className="lg:col-span-6" aria-label="Alguns projetos da Aura Dev">
          <ul className="grid grid-cols-2 gap-3 md:gap-4">
            {mosaic.map((p, i) => (
              <li key={p.slug} className={i % 2 === 1 ? "mt-6 md:mt-10" : ""}>
                <figure className="rounded-lg border border-border bg-card overflow-hidden">
                  <img
                    src={p.cover}
                    alt={`Arte do ${p.title}`}
                    width={p.coverSize.width}
                    height={p.coverSize.height}
                    decoding="async"
                    {...(i === 0 ? ({ fetchpriority: "high" } as object) : {})}
                    className="w-full h-auto block"
                  />
                  <figcaption className="px-3 py-2 text-sm border-t border-border">
                    <span className="block font-medium">{p.title}</span>
                    <span className="block text-muted-foreground">{p.status}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
