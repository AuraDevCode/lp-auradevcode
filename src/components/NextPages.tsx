import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { pages, type PageKey } from "@/config/pages";

const NextPages = ({ to }: { to: [PageKey, PageKey, PageKey] }) => (
  <nav className="rail grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border" aria-label="Continue">
    {to.map((key) => (
      <Link key={key} to={pages[key].path} className="spot group bg-card p-8 md:p-10">
        <span className="mono-label text-muted-foreground">{pages[key].label}</span>
        <span className="block text-xl font-medium mt-4 mb-8">{pages[key].teaser}</span>
        <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-2" aria-hidden="true" />
      </Link>
    ))}
  </nav>
);

export default NextPages;
