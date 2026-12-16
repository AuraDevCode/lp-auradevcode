import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import auraLogo from "@/assets/aura-logo.webp";
import { getWhatsappLink, siteConfig, whatsappMessages } from "@/config/site";
import { pages } from "@/config/pages";

const navLinks = [pages.home, pages.services, pages.portfolio, pages.process, pages.contact];

const whatsappLink = getWhatsappLink(whatsappMessages.startProject);

const Navbar = () => {
  const { pathname } = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

  const current = pathname.replace(/\/$/, "") || "/";
  const isActive = (link: (typeof navLinks)[number]) => current === link.path;
  const ariaCurrent = (link: (typeof navLinks)[number]) => (isActive(link) ? ("page" as const) : undefined);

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
        className={`fixed top-0 left-0 right-0 z-50 ${
          isOpen
            ? "bg-background border-b border-border"
            : isScrolled
              ? "bg-background/90 backdrop-blur border-b border-border lg:bg-transparent lg:border-0 lg:backdrop-blur-none"
              : ""
        }`}
      >
        <div className="px-6">
          <div className="flex items-center justify-between h-16 lg:h-14 lg:mt-3 lg:mx-auto lg:w-fit lg:gap-8 lg:rounded-full lg:border lg:border-border lg:bg-card/95 lg:backdrop-blur lg:pl-5 lg:pr-2 lg:shadow-lg lg:shadow-black/5">
            <Link to="/" className="flex items-center gap-3 min-h-[44px]">
              <img src={auraLogo} alt="" width={40} height={40} className="w-10 h-10 object-contain" />
              <span className="text-lg font-semibold tracking-tight whitespace-nowrap">{siteConfig.company.name}</span>
            </Link>

            <div className="hidden lg:flex items-center gap-6 text-sm">
              {navLinks.map((link) => (
                <Link key={link.label} to={link.path} aria-current={ariaCurrent(link)} className={linkClass(isActive(link))}>
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="hidden lg:block">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-grad"
              >
                Falar no WhatsApp
              </a>
            </div>

            <button
              ref={buttonRef}
              type="button"
              className="lg:hidden -mr-2 w-12 h-12 inline-flex items-center justify-center"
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
          <div id="menu-mobile" className="lg:hidden bg-background border-t border-border h-[calc(100dvh-4rem)] overflow-y-auto">
            <div className="container mx-auto px-6 py-4 flex flex-col">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.path}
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
