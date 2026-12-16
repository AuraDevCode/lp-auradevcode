import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import SectionHead from "./SectionHead";
import { products } from "@/data/projects";

const stories = [
  { slug: "minha-obra", headline: "Gestão de obra com leitura de notas por OCR e modo offline" },
  { slug: "finora", headline: "Extratos em PDF, OFX e CSV reunidos em um só lugar" },
  { slug: "kalenda", headline: "Agenda, anamnese e cobranças no mesmo portal" },
].map((s) => ({ ...s, project: products.find((p) => p.slug === s.slug)! }));

const Highlights = () => {
  const [i, setI] = useState(0);
  const go = (d: number) => setI((v) => (v + d + stories.length) % stories.length);
  const { project, headline } = stories[i];

  return (
    <section className="rail">
      <SectionHead label="Destaques" title="O que cada um resolve">
        <div className="flex gap-2">
          <button type="button" aria-label="Destaque anterior" onClick={() => go(-1)} className="btn-line !px-0 w-11">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button type="button" aria-label="Próximo destaque" onClick={() => go(1)} className="btn-line !px-0 w-11">
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </SectionHead>
      <div key={project.slug} className="animate-fade-up grid md:grid-cols-2 border-t border-border bg-card" aria-live="polite">
        <div className="p-7 md:p-12 flex flex-col min-h-[320px]">
          <p className="mono-label text-muted-foreground mb-10">
            {i + 1} de {stories.length} · {project.title} · {project.status}
          </p>
          <h3 className="text-3xl font-medium tracking-tight mt-auto mb-4">{headline}</h3>
          <p className="text-muted-foreground">{project.description}</p>
        </div>
        <div className="dot-grid bg-background flex items-center justify-center p-7 md:p-12 border-t md:border-t-0 md:border-l border-border">
          <img
            src={project.cover}
            alt={`Arte do ${project.title}`}
            width={project.coverSize.width}
            height={project.coverSize.height}
            loading="lazy"
            className="w-full h-auto rounded-md border border-border shadow-xl shadow-black/10"
          />
        </div>
      </div>
    </section>
  );
};

export default Highlights;
