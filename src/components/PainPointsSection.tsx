import { Link } from "react-router-dom";

const painPoints = [
  {
    title: "Planilhas e retrabalho",
    description:
      "Informação espalhada em planilhas, papel e WhatsApp. O mesmo dado é digitado várias vezes e algo sempre se perde.",
    delivery:
      "Um sistema único para o seu processo. Exemplo: o Minha Obra reúne etapas, gastos, compras e fornecedores de uma obra, com leitura de notas por OCR.",
    project: { label: "Ver o Minha Obra", href: "/portfolio" },
  },
  {
    title: "Sistema difícil de mudar",
    description: "O sistema atual é antigo e cada ajuste demora semanas, ou ninguém mais sabe como ele funciona.",
    delivery:
      "Um sistema web novo, com código organizado e entregue a você, que evolui em entregas semanais em vez de ajustes que levam semanas.",
    project: null,
  },
  {
    title: "Atendimento que não escala",
    description: "O WhatsApp lota, agendamentos e cobranças são feitos à mão e o cliente espera mais do que deveria.",
    delivery:
      "Agenda, portal do cliente e cobranças integrados ao WhatsApp. É o que o Kalenda, nosso sistema de agendamento em desenvolvimento, faz.",
    project: { label: "Ver o Kalenda", href: "/portfolio" },
  },
];

const PainPointsSection = () => {
  return (
    <section className="py-14 md:py-24 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mb-10 md:mb-14">
          <h2 className="title-rule text-3xl md:text-4xl mb-4">O que está te travando?</h2>
          <p className="text-muted-foreground text-lg">Três situações em que vale trocar a planilha por um sistema.</p>
        </div>

        <ol className="grid md:grid-cols-3 md:divide-x divide-y md:divide-y-0 divide-border border-y border-border">
          {painPoints.map((point, index) => (
            <li key={point.title} className="py-8 md:py-10 md:px-8 first:md:pl-0 last:md:pr-0">
              <span className="font-display text-sm text-primary">0{index + 1}</span>
              <h3 className="text-xl mt-3 mb-3">{point.title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">{point.description}</p>
              <p className="text-foreground/90 leading-relaxed">{point.delivery}</p>
              {point.project && (
                <Link
                  to={point.project.href}
                  className="touch-target mt-2 text-primary underline underline-offset-4 hover:text-foreground"
                >
                  {point.project.label} →
                </Link>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default PainPointsSection;
