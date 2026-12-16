import PageShell from "@/components/PageShell";
import PageHero from "@/components/PageHero";
import ServicesSection from "@/components/ServicesSection";
import PainPointsSection from "@/components/PainPointsSection";
import NextPages from "@/components/NextPages";
import CtaBand from "@/components/CtaBand";
import type { DotShape } from "@/components/DotCanvas";

const shapes: DotShape[] = [{ text: "Web" }, { text: "Android" }, { text: "IA" }, { text: "APIs" }];

const Services = () => (
  <PageShell page="services">
    <PageHero
      label="Serviços"
      title="O que a gente desenvolve."
      text="Sistemas web, apps Android, automação com IA e as integrações que ligam tudo ao que você já usa."
      shapes={shapes}
    />
    <ServicesSection />
    <PainPointsSection />
    <NextPages to={["portfolio", "process", "contact"]} />
    <CtaBand />
  </PageShell>
);

export default Services;
