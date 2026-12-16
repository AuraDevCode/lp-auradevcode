import PageShell from "@/components/PageShell";
import PageHero from "@/components/PageHero";
import DifferentialsSection from "@/components/DifferentialsSection";
import NextPages from "@/components/NextPages";
import CtaBand from "@/components/CtaBand";
import type { DotShape } from "@/components/DotCanvas";

const shapes: DotShape[] = [{ text: "Ouvir" }, { text: "Planejar" }, { text: "Entregar" }, { text: "Publicar" }];

const Process = () => (
  <PageShell page="process">
    <PageHero
      label="Como trabalhamos"
      title="Você acompanha cada entrega."
      text="Proposta por escrito, versão de teste a cada semana e o código fica com você no final."
      shapes={shapes}
    />
    <DifferentialsSection />
    <NextPages to={["services", "portfolio", "contact"]} />
    <CtaBand />
  </PageShell>
);

export default Process;
