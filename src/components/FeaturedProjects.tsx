import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { products, sites } from "@/data/projects";
import { siteConfig } from "@/config/site";

const main = products[0];
const second = products.find((p) => p.slug === "auraquiz")!;
const landing = sites[0];

const FeaturedProjects = () => {
  return (
    <section className="py-14 md:py-24 border-t border-border bg-card/40">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10 md:mb-14">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl mb-4">Projetos no ar</h2>
            <p className="text-muted-foreground text-lg">
              Sistemas, apps e automações em produção para empresas de Sergipe e de todo o Brasil.
            </p>
          </div>
          <Link
            to={siteConfig.links.portfolio}
            className="touch-target text-primary underline underline-offset-4 hover:text-foreground whitespace-nowrap"
          >
            Ver todos os projetos <ArrowRight className="ml-1 w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid lg:grid-cols-5 gap-6">
          <article className="lg:col-span-3 rounded-lg border border-border bg-card overflow-hidden flex flex-col">
            <img
              src={main.cover}
              alt={`Arte do ${main.title}`}
              width={main.coverSize.width}
              height={main.coverSize.height}
              loading="lazy"
              className="w-full h-auto"
            />
            <div className="p-6 md:p-8">
              <p className="text-sm text-status mb-2">{main.status}</p>
              <h3 className="text-2xl mb-3">{main.title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-5">{main.description}</p>
              <div className="flex flex-wrap gap-x-6">
                {main.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${l.label} do ${main.title} (abre em nova aba)`}
                    className="touch-target text-primary underline underline-offset-4 hover:text-foreground"
                  >
                    {l.label} ↗
                  </a>
                ))}
              </div>
            </div>
          </article>

          <div className="lg:col-span-2 grid gap-6">
            {[
              { title: second.title, status: second.status, description: second.description, img: second.cover, size: second.coverSize, link: second.links[0], alt: `Arte do ${second.title}` },
              { title: landing.title, status: "Site no ar", description: landing.description, img: landing.image, size: landing.imageSize, link: landing.link ? { label: "Acessar", href: landing.link } : undefined, alt: `Página inicial do site ${landing.title}` },
            ].map((item) => (
              <article key={item.title} className="rounded-lg border border-border bg-card overflow-hidden">
                <img
                  src={item.img}
                  alt={item.alt}
                  width={item.size.width}
                  height={item.size.height}
                  loading="lazy"
                  className="w-full h-36 object-cover"
                />
                <div className="p-5">
                  <p className="text-sm text-status mb-1">{item.status}</p>
                  <h3 className="text-lg mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                  {item.link && (
                    <a
                      href={item.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${item.link.label} ${item.title} (abre em nova aba)`}
                      className="touch-target mt-1 text-primary underline underline-offset-4 hover:text-foreground"
                    >
                      {item.link.label} ↗
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;
