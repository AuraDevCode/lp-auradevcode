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

const DifferentialsSection = () => {
  return (
    <section className="py-14 md:py-24 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mb-10 md:mb-14">
          <h2 className="title-rule text-3xl md:text-4xl mb-4">Como trabalhamos</h2>
          <p className="text-muted-foreground text-lg">Quatro etapas, do primeiro contato ao sistema em uso.</p>
        </div>

        <ol className="grid md:grid-cols-4 gap-0 md:gap-8 relative">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="relative pl-10 pb-10 last:pb-0 md:pl-0 md:pb-0 md:pt-8 md:border-t md:border-border border-l md:border-l-0 border-border ml-3 md:ml-0"
            >
              <span className="absolute -left-3 top-0 md:left-0 md:-top-3.5 w-7 h-7 rounded-full bg-background border border-primary text-sm font-display flex items-center justify-center text-primary">
                {index + 1}
              </span>
              <h3 className="text-xl mb-3">{step.title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">{step.description}</p>
              <ul className="space-y-2 text-foreground/85">
                {step.features.map((feature) => (
                  <li key={feature} className="flex gap-3">
                    <span className="mt-2.5 w-1 h-1 rounded-full bg-muted-foreground shrink-0" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default DifferentialsSection;
