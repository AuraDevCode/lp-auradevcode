import type { ReactNode } from "react";
import FooterSection from "./FooterSection";
import { pages, type PageKey } from "@/config/pages";
import { useSeo } from "@/lib/seo";

/** Fundo, metadados e rodapé comuns a todas as páginas */
const PageShell = ({ page, children }: { page: PageKey; children: ReactNode }) => {
  const { title, description, path } = pages[page];
  useSeo({ title, description, path });

  return (
    <div className="min-h-screen aura-bg">
      <main id="conteudo" className="[&_.rail]:bg-card/60 [&_.rail]:border-b">
        {children}
      </main>
      <FooterSection />
    </div>
  );
};

export default PageShell;
