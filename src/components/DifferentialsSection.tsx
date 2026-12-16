import SectionHead from "./SectionHead";

const steps = [
  {
    title: "Conversa e levantamento",
    description: "Entendemos o seu processo, quem vai usar o sistema e o que precisa ficar pronto primeiro.",
    features: ["Reunião sem custo", "Mapeamento do processo", "Prioridades definidas"],
  },
  {
    title: "Proposta com escopo e prazo",
    description: "Você recebe por escrito o que será entregue, em quanto tempo e por quanto.",
    features: ["Escopo claro", "Prazo por etapa", "Sem surpresas no valor"],
  },
  {
    title: "Entregas semanais",
    description: "A cada semana você vê o sistema evoluindo e pode ajustar o rumo cedo.",
    features: ["Versão de teste online", "Ajustes contínuos", "Comunicação direta"],
  },
  {
    title: "Publicação e suporte",
    description: "Colocamos no ar ou na loja e acompanhamos o uso depois da entrega.",
    features: ["Deploy e Play Store", "Treinamento da equipe", "Manutenção sob demanda"],
  },
];

/* Quadrado de pontos: cada etapa acende mais uma parte */
const Matrix = ({ level }: { level: number }) => (
  <span className="grid grid-cols-6 gap-1.5 w-fit" aria-hidden="true">
    {Array.from({ length: 36 }, (_, i) => (
      <span
        key={i}
        className={`w-1.5 h-1.5 rounded-full transition-all duration-500 group-hover:scale-150 ${
          i % 6 <= level + 1 ? "bg-primary group-hover:bg-brand-2" : "bg-border"
        }`}
        style={{ transitionDelay: `${((i % 6) + Math.floor(i / 6)) * 35}ms` }}
      />
    ))}
  </span>
);

const DifferentialsSection = () => (
  <section className="rail">
    <SectionHead label="Como trabalhamos" title="Do primeiro contato ao sistema em uso" />
    <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-border border-t border-border">
      {steps.map((step, index) => (
        <li key={step.title} className="spot group bg-card p-7 md:p-8">
          <Matrix level={index} />
          <h3 className="text-lg font-semibold mt-10 mb-2">{step.title}</h3>
          <p className="text-muted-foreground mb-5">{step.description}</p>
          <p className="mono-label text-muted-foreground leading-6">{step.features.join(" · ")}</p>
        </li>
      ))}
    </ol>
  </section>
);

export default DifferentialsSection;
