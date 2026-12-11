import { Mail, MapPin, Phone } from "lucide-react";
import auraLogo from "@/assets/aura-logo.webp";
import { siteConfig } from "@/config/site";

const serviceLinks = [
  { label: "Sistemas web sob medida", id: "servico-sistemas-web" },
  { label: "Apps Android e web", id: "servico-apps" },
  { label: "Automação com IA", id: "servico-automacao" },
  { label: "Integrações e APIs", id: "servico-integracoes" },
];

const FooterSection = () => {
  return (
    <footer className="border-t border-border">
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-10 md:gap-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img src={auraLogo} alt="" width={40} height={40} className="w-10 h-10 object-contain" />
              <span className="text-2xl font-display font-semibold">{siteConfig.company.name}</span>
            </div>
            <p className="text-foreground/90 max-w-sm mb-2">{siteConfig.company.tagline}.</p>
            <p className="text-muted-foreground max-w-sm mb-4">{siteConfig.company.description}</p>
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="touch-target text-muted-foreground hover:text-foreground underline underline-offset-4"
            >
              Instagram
            </a>
          </div>

          <nav aria-label="Serviços">
            <p className="font-display font-semibold mb-3">Serviços</p>
            <ul className="text-muted-foreground">
              {serviceLinks.map((link) => (
                <li key={link.id}>
                  <a href={`/#${link.id}`} className="touch-target hover:text-foreground transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-display font-semibold mb-3">Contato</p>
            <ul className="text-muted-foreground">
              <li>
                <a href={`mailto:${siteConfig.contact.email}`} className="touch-target gap-2 hover:text-foreground break-all">
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  {siteConfig.contact.email}
                </a>
              </li>
              <li>
                <a href={`tel:${siteConfig.contact.phoneTel}`} className="touch-target gap-2 hover:text-foreground">
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li className="touch-target gap-2">
                <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                {siteConfig.contact.location}
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-10 pt-6 flex flex-col md:flex-row justify-between gap-2 text-sm text-muted-foreground">
          <p>© {siteConfig.company.copyrightYear} {siteConfig.company.name}. Todos os direitos reservados.</p>
          <p>Aracaju/SE · Atendimento remoto em todo o Brasil</p>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
