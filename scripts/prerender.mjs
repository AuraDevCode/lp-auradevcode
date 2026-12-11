// Pré-render pós-build: gera HTML estático para / e /portfolio e 404.html (noindex).
import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { pathToFileURL } from "node:url";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");
const { render, faqs } = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);

const SITE = "https://auradevcode.com.br";
const template = readFileSync(path.join(dist, "index.html"), "utf8");

// Preload só da fonte principal (latin)
const assets = readdirSync(path.join(dist, "assets"));
const interFont = assets.find((f) => /^inter-latin-wght-normal.*\.woff2$/.test(f));
const preload = interFont
  ? `<link rel="preload" href="/assets/${interFont}" as="font" type="font/woff2" crossorigin />\n    `
  : "";

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");

const routes = [
  {
    url: "/",
    out: "index.html",
    title: "Aura Dev | Sistemas web, apps e automação com IA",
    description:
      "Sistemas web sob medida, apps Android e automação com inteligência artificial. Do levantamento ao app publicado na loja. Aracaju/SE, atendimento em todo o Brasil.",
    ogDescription: "Do levantamento ao app publicado na loja. Sistemas web, apps Android e automação com IA.",
    image: "og-home.jpg",
    imageAlt: "Aura Dev: sistemas web e apps Android sob medida",
    canonical: `${SITE}/`,
    jsonld: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  },
  {
    url: "/portfolio",
    out: "portfolio/index.html",
    title: "Projetos e portfólio | Aura Dev",
    description:
      "Apps publicados, sistemas em produção e sites desenvolvidos pela Aura Dev, com o status real de cada projeto.",
    ogDescription: "Apps publicados, sistemas em produção e sites, com o status real de cada projeto.",
    image: "og-portfolio.jpg",
    imageAlt: "Aura Dev: projetos e portfólio",
    canonical: `${SITE}/portfolio`,
  },
  {
    url: "/__404__",
    out: "404.html",
    title: "Página não encontrada | Aura Dev",
    description: "A página que você procura não existe.",
    ogDescription: "A página que você procura não existe.",
    image: "og-home.jpg",
    imageAlt: "Aura Dev",
    canonical: null,
  },
];

for (const r of routes) {
  let html = template.replace("<!--PRERENDER_ROOT-->", render(r.url));
  const set = (re, value) => {
    if (!re.test(html)) throw new Error(`Padrão não encontrado: ${re}`);
    html = html.replace(re, value);
  };
  set(/<title>.*?<\/title>/, `<title>${esc(r.title)}</title>`);
  set(/<meta name="description" content=".*?" \/>/, `<meta name="description" content="${esc(r.description)}" />`);
  set(/<meta property="og:title" content=".*?" \/>/, `<meta property="og:title" content="${esc(r.title)}" />`);
  set(/<meta property="og:description" content=".*?" \/>/, `<meta property="og:description" content="${esc(r.ogDescription)}" />`);
  set(/<meta name="twitter:title" content=".*?" \/>/, `<meta name="twitter:title" content="${esc(r.title)}" />`);
  set(/<meta name="twitter:description" content=".*?" \/>/, `<meta name="twitter:description" content="${esc(r.ogDescription)}" />`);
  set(/(og|twitter):image" content=".*?"/g, (m, k) => `${k}:image" content="${SITE}/${r.image}"`);
  set(/<meta property="og:image:alt" content=".*?" \/>/, `<meta property="og:image:alt" content="${esc(r.imageAlt)}" />`);
  if (r.canonical) {
    set(/<link rel="canonical" href=".*?" \/>/, `<link rel="canonical" href="${r.canonical}" />`);
    set(/<meta property="og:url" content=".*?" \/>/, `<meta property="og:url" content="${r.canonical}" />`);
  } else {
    set(/\s*<link rel="canonical" href=".*?" \/>/, "");
    set(/\s*<meta property="og:url" content=".*?" \/>/, "");
    html = html.replace("</head>", `  <meta name="robots" content="noindex" />\n  </head>`);
  }
  if (r.jsonld) {
    html = html.replace("</head>", `  <script type="application/ld+json">${JSON.stringify(r.jsonld)}</script>\n  </head>`);
  }
  html = html.replace("</head>", `  ${preload}</head>`);

  const file = path.join(dist, r.out);
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, html);
  console.log("prerender:", r.out, `(${html.length} bytes)`);
}

rmSync(ssrDir, { recursive: true, force: true });
