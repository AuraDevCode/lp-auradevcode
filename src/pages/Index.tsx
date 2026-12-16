import PageShell from "@/components/PageShell";
import HeroSection from "@/components/HeroSection";
import Marquee from "@/components/Marquee";
import SolutionSection from "@/components/SolutionSection";
import FeaturedProjects from "@/components/FeaturedProjects";
import NextPages from "@/components/NextPages";
import CtaBand from "@/components/CtaBand";

const Index = () => (
  <PageShell page="home">
    <HeroSection />
    <Marquee />
    <SolutionSection />
    <FeaturedProjects />
    <NextPages to={["services", "process", "contact"]} />
    <CtaBand />
  </PageShell>
);

export default Index;
