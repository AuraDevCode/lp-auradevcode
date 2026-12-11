import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import auraLogo from "@/assets/aura-logo.webp";
import { getWhatsappLink, siteConfig, whatsappMessages } from "@/config/site";

const navLinks = [
  { label: "Serviços", href: siteConfig.links.sections.services, section: "servicos" },
  { label: "Como trabalhamos", href: siteConfig.links.sections.process, section: "como-trabalhamos" },
  { label: "Projetos", href: siteConfig.links.portfolio, section: "projetos" },
  { label: "Dúvidas", href: siteConfig.links.sections.faq, section: "perguntas" },
  { label: "Contato", href: siteConfig.links.sections.contact, section: "contato" },
];

const spySections = ["servicos", "projetos", "como-trabalhamos", "perguntas", "contato"];
const whatsappLink = getWhatsappLink(whatsappMessages.startProject);

const Navbar = () => {
  const { pathname } = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy na home
  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection(null);
      return;
    }
    const els = spySections.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    const onTop = () => window.scrollY < 200 && setActiveSection(null);
    window.addEventListener("scroll", onTop, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, [pathname]);

  useEffect(() => setIsOpen(false), [pathname]);

  // Menu aberto: trava scroll, fecha com Esc e ao clicar fora
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onDown = (e: MouseEvent | TouchEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setIsOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
    };
  }, [isOpen]);

  const isActive = (link: (typeof navLinks)[number]) =>
    link.section === "projetos" ? pathname === "/portfolio" : pathname === "/" && activeSection === link.section;

  const ariaCurrent = (link: (typeof navLinks)[number]) =>
    isActive(link) ? (link.section === "projetos" ? "page" : "location") : undefined;

  const linkClass = (active: boolean) =>
    `relative py-1 transition-colors hover:text-foreground ${
      active ? "text-foreground after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:bg-primary" : "text-muted-foreground"
    }`;

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Pular para o conteúdo
      </a>
      <nav
        ref={navRef}
        aria-label="Principal"
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          isScrolled || isOpen ? "bg-background border-b border-border" : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-16 md:h-20">
            <Link to="/" className="flex items-center gap-3 min-h-[44px]">
              <img src={auraLogo} alt="" width={40} height={40} className="w-10 h-10 object-contain" />
              <span className="text-xl font-display font-semibold tracking-tight">{siteConfig.company.name}</span>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link key={link.label} to={link.href} aria-current={ariaCurrent(link)} className={linkClass(isActive(link))}>
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="hidden md:block">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="solid-button inline-flex items-center rounded-md px-5 h-10 text-sm"
              >
                Falar no WhatsApp
              </a>
            </div>

            <button
              ref={buttonRef}
              type="button"
              className="md:hidden -mr-2 w-12 h-12 inline-flex items-center justify-center"
              aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={isOpen}
              aria-controls="menu-mobile"
              onClick={() => setIsOpen((v) => !v)}
            >
              {isOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div id="menu-mobile" className="md:hidden bg-background border-t border-border h-[calc(100dvh-4rem)] overflow-y-auto">
            <div className="container mx-auto px-6 py-4 flex flex-col">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  aria-current={ariaCurrent(link)}
                  className={`min-h-[48px] flex items-center text-lg border-b border-border ${
                    isActive(link) ? "text-primary" : "text-foreground"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="solid-button mt-6 inline-flex items-center justify-center rounded-md min-h-[48px] px-6"
              >
                Falar no WhatsApp
              </a>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
