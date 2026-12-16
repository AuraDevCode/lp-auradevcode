import PageShell from "@/components/PageShell";
import PageHero from "@/components/PageHero";
import ProjectIndex from "@/components/ProjectIndex";
import Highlights from "@/components/Highlights";
import NextPages from "@/components/NextPages";
import CtaBand from "@/components/CtaBand";
import type { DotShape } from "@/components/DotCanvas";
import { products, sites } from "@/data/projects";

const shapes: DotShape[] = [...products.slice(0, 10), ...sites].map((p) => ({ text: p.title }));

const Portfolio = () => (
  <PageShell page="portfolio">
    <PageHero
      label="Portfólio"
      title="Apps, sistemas e sites. Uma só equipe."
      text="Cada projeto aqui foi desenvolvido pela Aura Dev, com nome e produto próprios. O status de cada um é o real."
      shapes={shapes}
      colored={false}
    />
    <section className="rail">
      <h2 className="px-6 md:px-12 py-10 text-4xl md:text-5xl font-medium tracking-[-0.035em]">Todos os projetos</h2>
      <ProjectIndex />
    </section>
    <Highlights />
    <NextPages to={["services", "process", "contact"]} />
    <CtaBand />
  </PageShell>
);

export default Portfolio;
