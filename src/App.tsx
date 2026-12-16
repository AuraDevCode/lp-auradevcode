import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect, type ReactNode } from "react";
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Index from "./pages/Index";
import Portfolio from "./pages/Portfolio";
import Services from "./pages/Services";
import Process from "./pages/Process";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

/** Links antigos da página única (ex.: /#servicos) levam à página nova */
const oldAnchors: Record<string, string> = {
  "#servicos": "/servicos",
  "#projetos": "/portfolio",
  "#como-trabalhamos": "/como-trabalhamos",
  "#perguntas": "/contato#perguntas",
  "#contato": "/contato",
};

const ScrollToHash = () => {
  const { hash, pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (pathname === "/" && hash) {
      const target = oldAnchors[hash] ?? (hash.startsWith("#servico-") ? `/servicos${hash}` : null);
      if (target) {
        navigate(target, { replace: true });
        return;
      }
    }
    if (!hash) {
      window.scrollTo({ top: 0 });
      return;
    }

    window.requestAnimationFrame(() => {
      const target = document.querySelector(hash);
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, [hash, pathname, navigate]);

  return null;
};

export const AppRoutes = ({ children }: { children?: ReactNode }) => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      {children}
      <ScrollToHash />
      <Spotlight />
      <Navbar />
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/servicos" element={<Services />} />
        <Route path="/como-trabalhamos" element={<Process />} />
        <Route path="/contato" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </TooltipProvider>
  </QueryClientProvider>
);

/** Atualiza a posição do holofote dos elementos .spot */
const Spotlight = () => {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const el = (e.target as Element).closest?.<HTMLElement>(".spot");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);
  return null;
};

const App = () => (
  <BrowserRouter>
    <AppRoutes />
  </BrowserRouter>
);

export default App;
