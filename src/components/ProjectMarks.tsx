import { Calculator, CalendarClock, Dumbbell, Globe, GraduationCap, HardHat, Lock, MapPin, PlaneLanding, Tag, Trophy, Wallet, type LucideIcon } from "lucide-react";

const icons: Record<string, LucideIcon> = {
  "minha-obra": HardHat,
  "meu-sergipe": MapPin,
  pouso: PlaneLanding,
  aurafit: Dumbbell,
  achadim: Tag,
  finora: Wallet,
  kalenda: CalendarClock,
  vedra: Lock,
  auraquiz: Trophy,
  auraedu: GraduationCap,
  "simulador-fator-r": Calculator,
};

/** Marca tipográfica de cada projeto */
export const ProjectMark = ({ slug, title }: { slug: string; title: string }) => {
  const Icon = icons[slug] ?? Globe;
  return (
    <span className="inline-flex items-center gap-2 font-bold text-lg tracking-tight whitespace-nowrap">
      <Icon className="w-5 h-5" aria-hidden="true" />
      {title}
    </span>
  );
};
