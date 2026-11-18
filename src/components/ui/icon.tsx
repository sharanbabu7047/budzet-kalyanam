import {
  AudioLines,
  Building2,
  ClipboardList,
  Drum,
  Flame,
  Flower2,
  Heart,
  Leaf,
  Sparkles,
  Users,
  UtensilsCrossed,
  Zap,
  type LucideIcon,
} from "lucide-react";

const icons = {
  building: Building2,
  current: Zap,
  zap: Zap,
  purohit: Flame,
  flame: Flame,
  pooja: Flower2,
  flower: Flower2,
  drum: Drum,
  music: AudioLines,
  utensils: UtensilsCrossed,
  clipboard: ClipboardList,
  users: Users,
  sparkles: Sparkles,
  leaf: Leaf,
  heart: Heart,
} satisfies Record<string, LucideIcon>;

export type IconKey = keyof typeof icons;

export function Icon({
  name,
  className,
  strokeWidth = 1.6,
}: {
  name: IconKey;
  className?: string;
  strokeWidth?: number;
}) {
  const Component = icons[name];
  return <Component className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
