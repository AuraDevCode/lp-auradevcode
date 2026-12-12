import HeroSection from "@/components/HeroSection";
import PainPointsSection from "@/components/PainPointsSection";
import SolutionSection from "@/components/SolutionSection";
import ServicesSection from "@/components/ServicesSection";
import FeaturedProjects from "@/components/FeaturedProjects";
import DifferentialsSection from "@/components/DifferentialsSection";
import AboutSection from "@/components/AboutSection";
import FaqSection from "@/components/FaqSection";
import ContactSection from "@/components/ContactSection";
import { useSeo } from "@/lib/seo";
import FactsStrip from "@/components/FactsStrip";
import FooterSection from "@/components/FooterSection";

const Index = () => {
  useSeo({
    title: "Aura Dev | Sistemas web, apps e automação com IA",
    description:
      "Sistemas web sob medida, apps Android e automação com inteligência artificial. Do levantamento ao app publicado na loja. Aracaju/SE, atendimento em todo o Brasil.",
    path: "/",
  });

  return (
    <div className="min-h-screen bg-background">
      <main id="conteudo">
        <HeroSection />
        <FactsStrip />
        <PainPointsSection />
        <SolutionSection />
        <section id="servicos" className="scroll-mt-24">
          <ServicesSection />
        </section>
        <section id="projetos" className="scroll-mt-24">
          <FeaturedProjects />
        </section>
        <section id="como-trabalhamos" className="scroll-mt-24">
          <DifferentialsSection />
        </section>
        <AboutSection />
        <section id="perguntas" className="scroll-mt-24">
          <FaqSection />
        </section>
        <section id="contato" className="scroll-mt-24">
          <ContactSection />
        </section>
      </main>
      <FooterSection />
    </div>
  );
};

export default Index;
