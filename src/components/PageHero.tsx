import type { ReactNode } from "react";
import DotCanvas, { type DotShape } from "./DotCanvas";

type Props = {
  label: string;
  title: string;
  text: string;
  shapes: DotShape[];
  colored?: boolean;
  children?: ReactNode;
};

/** Topo próprio de cada página interna */
const PageHero = ({ label, title, text, shapes, colored, children }: Props) => (
  <section className="overflow-hidden">
    <div className="mx-auto max-w-[1240px] px-6 md:px-12 pt-28 pb-12 lg:min-h-[640px] grid lg:grid-cols-2 gap-6 items-center">
      <div className="relative z-10 animate-fade-up">
        <p className="mono-label text-brand-2 mb-5">{label}</p>
        <h1 className="text-5xl md:text-6xl lg:text-7xl leading-[1.02] font-medium tracking-[-0.045em] mb-7">{title}</h1>
        <p className="text-lg text-muted-foreground max-w-md">{text}</p>
        {children && <div className="flex flex-wrap items-center gap-3 mt-9">{children}</div>}
      </div>
      <DotCanvas shapes={shapes} colored={colored} className="w-full h-[260px] md:h-[420px]" />
    </div>
  </section>
);

export default PageHero;
