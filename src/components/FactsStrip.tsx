import { products, sites } from "@/data/projects";

const facts = [
  { value: String(products.length), label: "produtos desenvolvidos" },
  { value: String(products.filter((p) => p.published).length), label: "já no ar" },
  { value: String(sites.length), label: "sites e landing pages" },
  { value: "Android e web", label: "mais automação com IA" },
];

const FactsStrip = () => (
  <section aria-label="Aura Dev em números" className="border-y border-border bg-card/40">
    <dl className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-y-6 py-8">
      {facts.map((f) => (
        <div key={f.label}>
          <dt className="sr-only">{f.label}</dt>
          <dd className="font-display text-2xl md:text-3xl font-semibold text-foreground">{f.value}</dd>
          <p className="text-sm text-muted-foreground mt-1" aria-hidden="true">{f.label}</p>
        </div>
      ))}
    </dl>
  </section>
);

export default FactsStrip;
