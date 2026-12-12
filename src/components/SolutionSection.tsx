import { siteConfig } from "@/config/site";

const items = [
  {
    title: "Dados protegidos",
    description: "Revisão de código, testes nas partes críticas e tratamento de dados conforme a LGPD.",
  },
  {
    title: "Funciona no celular e no computador",
    description: "Telas simples de usar, inclusive offline quando faz sentido, como no app Minha Obra.",
  },
  {
    title: "Pronto para receber novas funções",
    description: "Arquitetura organizada para acrescentar módulos sem refazer o que já funciona.",
  },
];

const SolutionSection = () => {
  return (
    <section className="py-14 md:py-24 border-t border-border bg-card/40">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-10 lg:gap-20">
        <div>
          <h2 className="title-rule text-3xl md:text-4xl mb-6">Software feito a partir do seu processo</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Cada sistema da {siteConfig.company.name} começa pelo jeito que sua equipe já trabalha. No Minha Obra, por
            exemplo, as notas fiscais são lidas por OCR e os gastos da obra ficam em um só lugar.
          </p>
        </div>
        <ul className="divide-y divide-border border-y border-border self-start">
          {items.map((item) => (
            <li key={item.title} className="py-6">
              <h3 className="text-lg mb-1">{item.title}</h3>
              <p className="text-muted-foreground">{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default SolutionSection;
