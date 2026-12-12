import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { products } from "@/data/projects";
import { siteConfig } from "@/config/site";

const FeaturedProjects = () => {
  return (
    <section className="py-14 md:py-24 border-t border-border bg-card/40">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10 md:mb-14">
          <div className="max-w-2xl">
            <h2 className="title-rule text-3xl md:text-4xl mb-4">Projetos</h2>
            <p className="text-muted-foreground text-lg">
              Apps, sistemas e ferramentas que a Aura Dev desenvolveu, cada um com o status real.
            </p>
          </div>
          <Link
            to={siteConfig.links.portfolio}
            className="touch-target text-primary underline underline-offset-4 hover:text-foreground whitespace-nowrap"
          >
            Ver todos os projetos <ArrowRight className="ml-1 w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {products.map((p) => (
            <li key={p.slug}>
              <article className="h-full rounded-lg border border-border bg-card overflow-hidden flex flex-col hover:border-primary/40 transition-colors">
                <img
                  src={p.cover}
                  alt={`Arte do ${p.title}`}
                  width={p.coverSize.width}
                  height={p.coverSize.height}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto"
                />
                <div className="p-5 flex flex-col flex-1">
                  <p className={`text-sm mb-1 ${p.published ? "text-status" : "text-muted-foreground"}`}>{p.status}</p>
                  <h3 className="text-lg mb-2">{p.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3 mb-3">{p.description}</p>
                  <div className="mt-auto flex flex-wrap gap-x-5">
                    {p.links.length === 0 && (
                      <span className="text-sm text-muted-foreground min-h-[44px] inline-flex items-center">Link em breve</span>
                    )}
                    {p.links.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${l.label} do ${p.title} (abre em nova aba)`}
                        className="touch-target text-sm text-primary underline underline-offset-4 hover:text-foreground"
                      >
                        {l.label} ↗
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default FeaturedProjects;
