import { useState } from "react";
import { ArrowUpRight, LayoutGrid, List } from "lucide-react";
import { ProjectMark } from "./ProjectMarks";
import { getWhatsappLink, whatsappMessages } from "@/config/site";
import { products, sites } from "@/data/projects";

const domain = (href: string) =>
  href.includes("play.google")
    ? "Google Play"
    : href.includes("github.io")
      ? "Privacidade"
      : new URL(href).hostname.replace(/^www\./, "");

type Item = {
  slug: string;
  title: string;
  description: string;
  category: string;
  tag: string;
  status: string;
  links: { href: string; label: string }[];
};

const items: Item[] = [
  ...products.map((p) => ({
    slug: p.slug,
    title: p.title,
    description: p.short,
    category: p.category,
    tag: p.year,
    status: p.status,
    links: p.links.map((l) => ({ href: l.href, label: domain(l.href) })),
  })),
  ...sites.map((s) => ({
    slug: s.slug,
    title: s.title,
    description: s.description,
    category: "Sites",
    tag: "Site",
    status: s.link ? "No ar" : "Link em breve",
    links: s.link ? [{ href: s.link, label: domain(s.link) }] : [],
  })),
];

const categories = [...new Set(items.map((i) => i.category))];
const views = [
  ["grid", LayoutGrid, "Grade"],
  ["list", List, "Lista"],
] as const;

const Links = ({ item }: { item: Item }) => (
  <div className="flex flex-wrap gap-x-5">
    {item.links.map((l) => (
      <a
        key={l.href}
        href={l.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${item.title}: ${l.label} (abre em nova aba)`}
        className="touch-target group/link mono-label gap-1"
      >
        <span className="underline-grad border-b border-foreground/40 pb-0.5">{l.label}</span>
        <ArrowUpRight
          className="w-4 h-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
          aria-hidden="true"
        />
      </a>
    ))}
    {item.links.length === 0 && (
      <a
        href={getWhatsappLink(whatsappMessages.project(item.title))}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Perguntar sobre ${item.title} no WhatsApp (abre em nova aba)`}
        className="touch-target mono-label text-muted-foreground underline underline-offset-4"
      >
        Perguntar sobre ele
      </a>
    )}
  </div>
);

/** Com `limit`, mostra só os primeiros projetos, sem filtros (amostra da home). */
const ProjectIndex = ({ limit }: { limit?: number }) => {
  const [category, setCategory] = useState("");
  const [view, setView] = useState<"grid" | "list">("grid");
  const shown = items.filter((i) => !category || i.category === category).slice(0, limit);

  return (
    <div>
      {!limit && (
      <div className="flex flex-wrap items-stretch border-y border-border bg-background">
        <label className="flex items-center px-4 md:px-6 border-r border-border min-h-[52px]">
          <span className="sr-only">Categoria</span>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="mono-label bg-transparent min-h-[44px]"
          >
            <option value="">Todas as categorias</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
        <p className="mono-label self-center px-6 text-muted-foreground hidden sm:block" aria-live="polite">
          Mostrando <span className="text-foreground">{category || "tudo"}</span>
        </p>
        <div className="ml-auto flex items-center gap-1 px-3" role="group" aria-label="Modo de exibição">
          {views.map(([v, Icon, label]) => (
            <button
              key={v}
              type="button"
              aria-label={label}
              aria-pressed={view === v}
              onClick={() => setView(v)}
              className={`w-11 h-11 rounded-md inline-flex items-center justify-center transition-colors ${
                view === v ? "bg-foreground text-background" : "hover:bg-muted"
              }`}
            >
              <Icon className="w-4 h-4" aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>

      )}

      {view === "grid" ? (
        <ul className="grid sm:grid-cols-2 lg:grid-cols-4 bg-card border-t border-border">
          {shown.map((item) => (
            <li key={item.slug} className="spot flex flex-col p-6 min-h-[280px] border-b border-border sm:border-r lg:[&:nth-child(4n)]:border-r-0">
              <div className="flex items-start justify-between gap-3 mb-6">
                <h3>
                  <ProjectMark slug={item.slug} title={item.title} />
                </h3>
                <span className="mono-label text-muted-foreground">{item.tag}</span>
              </div>
              <p className="text-muted-foreground mb-6">{item.description}</p>
              <p className="mono-label text-muted-foreground mt-auto">{item.category}</p>
              <p className="mono-label mb-1">{item.status}</p>
              <Links item={item} />
            </li>
          ))}
        </ul>
      ) : (
        <ul className="bg-card">
          {shown.map((item) => (
            <li key={item.slug} className="spot grid md:grid-cols-12 gap-2 md:gap-6 items-center px-6 py-4 border-b border-border">
              <h3 className="md:col-span-3">
                <ProjectMark slug={item.slug} title={item.title} />
              </h3>
              <p className="md:col-span-4 text-muted-foreground">{item.description}</p>
              <p className="md:col-span-2 mono-label">{item.status}</p>
              <div className="md:col-span-3">
                <Links item={item} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ProjectIndex;
