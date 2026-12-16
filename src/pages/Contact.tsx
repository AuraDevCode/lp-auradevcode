import PageShell from "@/components/PageShell";
import PageHero from "@/components/PageHero";
import ContactSection from "@/components/ContactSection";
import FaqSection from "@/components/FaqSection";
import NextPages from "@/components/NextPages";
import type { DotShape } from "@/components/DotCanvas";
import auraLogo from "@/assets/aura-logo.webp";

const shapes: DotShape[] = [{ text: "Olá" }, { image: auraLogo }];

const Contact = () => (
  <PageShell page="contact">
    <PageHero
      label="Contato"
      title="Vamos conversar."
      text="Conte o seu processo por WhatsApp, e-mail ou pelo formulário abaixo."
      shapes={shapes}
    />
    <ContactSection />
    <section id="perguntas" className="scroll-mt-24">
      <FaqSection />
    </section>
    <NextPages to={["services", "portfolio", "process"]} />
  </PageShell>
);

export default Contact;
