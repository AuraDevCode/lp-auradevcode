import { Link } from "react-router-dom";
import { useSeo } from "@/lib/seo";

const NotFound = () => {
  useSeo({ title: "Página não encontrada | Aura Dev", description: "A página que você procura não existe.", path: null });

  return (
    <main id="conteudo" className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="text-center">
        <p className="font-display text-6xl mb-4">404</p>
        <h1 className="text-2xl mb-4">Página não encontrada</h1>
        <p className="text-muted-foreground mb-8">O endereço pode ter mudado ou não existe mais.</p>
        <Link to="/" className="solid-button inline-flex items-center rounded-md min-h-[48px] px-6">
          Voltar para o início
        </Link>
      </div>
    </main>
  );
};

export default NotFound;
