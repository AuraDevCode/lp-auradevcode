import type { ReactNode } from "react";

const SectionHead = ({ label, title, children }: { label: string; title: string; children?: ReactNode }) => (
  <div className="px-6 md:px-12 pt-16 md:pt-28 pb-10 md:pb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
    <div className="max-w-2xl">
      <p className="mono-label text-muted-foreground mb-4">{label}</p>
      <h2 className="text-4xl md:text-5xl font-medium tracking-[-0.035em] leading-[1.05]">{title}</h2>
    </div>
    {children}
  </div>
);

export default SectionHead;
