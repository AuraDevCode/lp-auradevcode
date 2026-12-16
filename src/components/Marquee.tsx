import { ProjectMark } from "./ProjectMarks";
import { products, sites } from "@/data/projects";

const all = [...products, ...sites].map(({ slug, title }) => ({ slug, title }));
const rows = [all.filter((_, i) => i % 2 === 0), all.filter((_, i) => i % 2 === 1)];

/** Faixa decorativa; os mesmos projetos aparecem, acessíveis, na seção Portfólio. */
const Marquee = () => (
  <div className="marquee-wrap overflow-hidden border-y border-border bg-card" aria-hidden="true">
    {rows.map((row, r) => (
      <div key={r} className={`marquee flex w-max ${r ? "marquee-reverse border-t border-border" : ""}`}>
        {[...row, ...row, ...row, ...row].map((p, i) => (
          <div key={i} className="spot w-56 h-24 shrink-0 flex items-center justify-center border-r border-border">
            <ProjectMark {...p} />
          </div>
        ))}
      </div>
    ))}
  </div>
);

export default Marquee;
