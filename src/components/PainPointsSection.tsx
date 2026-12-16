import SectionHead from "./SectionHead";

const painPoints = [
  {
    title: "Planilhas e retrabalho",
    description: "Informação espalhada em planilhas, papel e WhatsApp. O mesmo dado é digitado várias vezes.",
    delivery: "Um sistema único para o seu processo, como o Minha Obra faz com etapas, gastos e fornecedores.",
  },
  {
    title: "Sistema difícil de mudar",
    description: "Cada ajuste demora semanas, ou ninguém mais sabe como o sistema funciona.",
    delivery: "Código organizado, entregue a você, que evolui em entregas semanais.",
  },
  {
    title: "Atendimento que não escala",
    description: "O WhatsApp lota e agendamentos e cobranças são feitos à mão.",
    delivery: "Agenda, portal do cliente e cobranças integrados, como no Kalenda, hoje em desenvolvimento.",
  },
];

const PainPointsSection = () => (
  <section className="rail">
    <SectionHead label="O problema" title="O que está te travando?" />
    <ul className="grid md:grid-cols-3 border-t border-border divide-y md:divide-y-0 md:divide-x divide-border">
      {painPoints.map((p) => (
        <li key={p.title} className="spot bg-card p-7 md:p-10 flex flex-col">
          <h3 className="text-xl font-semibold mb-3">{p.title}</h3>
          <p className="text-muted-foreground mb-8">{p.description}</p>
          <p className="mt-auto pt-5 border-t border-border">{p.delivery}</p>
        </li>
      ))}
    </ul>
  </section>
);

export default PainPointsSection;
