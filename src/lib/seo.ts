import { useEffect } from "react";

type Seo = { title: string; description: string; path: string | null };

const setMeta = (selector: string, attr: string, value: string) => {
  document.head.querySelector(selector)?.setAttribute(attr, value);
};

/** Atualiza metadados no cliente durante a navegação (o HTML pré-renderizado já traz os valores certos). */
export const useSeo = ({ title, description, path }: Seo) => {
  useEffect(() => {
    document.title = title;
    setMeta('meta[name="description"]', "content", description);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[name="twitter:title"]', "content", title);
    setMeta('meta[name="twitter:description"]', "content", description);
    if (path !== null) {
      const url = `https://auradevcode.com.br${path}`;
      setMeta('link[rel="canonical"]', "href", url);
      setMeta('meta[property="og:url"]', "content", url);
    }
    let robots = document.head.querySelector('meta[name="robots"]');
    if (path === null) {
      if (!robots) {
        robots = document.createElement("meta");
        robots.setAttribute("name", "robots");
        document.head.appendChild(robots);
      }
      robots.setAttribute("content", "noindex");
    } else {
      robots?.remove();
    }
  }, [title, description, path]);
};
