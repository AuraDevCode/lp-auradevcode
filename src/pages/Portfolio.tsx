import { Calendar } from "lucide-react";
import FooterSection from "@/components/FooterSection";
import { ContactBlock } from "@/components/ContactSection";
import { products, sites } from "@/data/projects";
import { getWhatsappLink, whatsappMessages } from "@/config/site";
import { useSeo } from "@/lib/seo";

const Portfolio = () => {
  useSeo({
    title: "Projetos e portfólio | Aura Dev",
    description:
      "Apps publicados, sistemas em produção e sites desenvolvidos pela Aura Dev, com o status real de cada projeto.",
    path: "/portfolio",
  });

  return (
    <div className="min-h-screen bg-background">
      <main id="conteudo">
        <section className="pt-28 pb-10 md:pt-36 md:pb-14">
          <div className="container mx-auto px-6">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-6xl mb-6">Produtos e sites no ar</h1>
              <p className="text-xl text-muted-foreground">
                Apps publicados, sistemas em produção e projetos em andamento, com o status real de cada um.
              </p>
            </div>
          </div>
        </section>

        <section className="py-10 md:py-16">
          <div className="container mx-auto px-6">
            <h2 className="text-2xl md:text-3xl mb-8">Produtos</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {products.map((product, index) => (
                <article
                  key={product.slug}
                  className="group bg-card rounded-lg overflow-hidden border border-border hover:border-primary/40 transition-colors flex flex-col"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={product.cover}
                      alt={`Arte do ${product.title}`}
                      width={product.coverSize.width}
                      height={product.coverSize.height}
                      loading={index < 3 ? "eager" : "lazy"}
                      {...(index === 0 ? ({ fetchpriority: "high" } as object) : {})}
                      decoding="async"
                      className="w-full h-40 object-cover"
                    />
                    <span className="absolute top-3 right-3 px-3 py-1 text-sm rounded-full bg-background/90 text-foreground">
                      {product.status}
                    </span>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-baseline justify-between gap-4 mb-2">
                      <h3 className="text-xl">{product.title}</h3>
                      <span className="text-sm text-muted-foreground whitespace-nowrap">{product.platform}</span>
                    </div>
                    <p className="text-muted-foreground mb-4">{product.description}</p>

                    <ul className="flex flex-wrap gap-2 mb-4" aria-label="Tecnologias">
                      {product.tags.map((tag) => (
                        <li key={tag} className="px-2.5 py-1 text-sm rounded bg-muted text-muted-foreground">
                          {tag}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto flex items-center justify-between gap-4 pt-3 border-t border-border">
                      <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4" aria-hidden="true" />
                        {product.year}
                      </span>
                      <div className="flex flex-wrap justify-end gap-x-4">
                        {product.links.length === 0 && (
                          <span className="text-sm text-muted-foreground min-h-[44px] inline-flex items-center">
                            Link em breve
                          </span>
                        )}
                        {product.links.map((link) => (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${link.label} do ${product.title} (abre em nova aba)`}
                            className="touch-target text-sm text-primary underline underline-offset-4 hover:text-foreground"
                          >
                            {link.label} ↗
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-10 md:py-16">
          <div className="container mx-auto px-6">
            <h2 className="text-2xl md:text-3xl mb-8">Sites e landing pages</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {sites.map((site) => (
                <article key={site.slug} className="bg-card rounded-lg overflow-hidden border border-border flex flex-col">
                  <img
                    src={site.image}
                    alt={`Página inicial do site ${site.title}`}
                    width={site.imageSize.width}
                    height={site.imageSize.height}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-36 object-cover"
                  />
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="text-lg mb-1">{site.title}</h3>
                    <p className="text-muted-foreground mb-3">{site.description}</p>
                    <ul className="flex flex-wrap gap-2 mb-3" aria-label="Tecnologias">
                      {site.tags.map((tag) => (
                        <li key={tag} className="px-2.5 py-1 text-sm rounded bg-muted text-muted-foreground">
                          {tag}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto">
                      {site.link ? (
                        <a
                          href={site.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Acessar o site ${site.title} (abre em nova aba)`}
                          className="touch-target text-sm text-primary underline underline-offset-4 hover:text-foreground"
                        >
                          Acessar ↗
                        </a>
                      ) : (
                        <span className="text-sm text-muted-foreground min-h-[44px] inline-flex items-center">{site.note}</span>
                      )}
                      <a
                        href={getWhatsappLink(whatsappMessages.project(site.title))}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Quero algo parecido com ${site.title} (abre o WhatsApp em nova aba)`}
                        className="touch-target text-sm text-muted-foreground hover:text-foreground underline underline-offset-4 ml-4"
                      >
                        Quero algo parecido
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-14 md:py-24 border-t border-border mt-10">
          <ContactBlock heading="Tem um projeto em mente?" />
        </section>
      </main>
      <FooterSection />
    </div>
  );
};

export default Portfolio;
