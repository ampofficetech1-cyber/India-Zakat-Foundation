import {
  Award, ArrowRight, BadgeCheck, Briefcase, Circle, FileCheck2,
  GraduationCap, HandCoins, HandHeart, Heart, HeartPulse, LifeBuoy,
  MoreHorizontal, ScrollText, ShieldCheck, Sparkles, Users,
  type LucideIcon,
} from "lucide-react";

export const ICON_MAP: Record<string, LucideIcon> = {
  Award, ArrowRight, BadgeCheck, Briefcase, FileCheck2, GraduationCap,
  HandCoins, HandHeart, Heart, HeartPulse, LifeBuoy, MoreHorizontal,
  ScrollText, ShieldCheck, Sparkles, Users,
};

export function getIcon(name: string): LucideIcon {
  return ICON_MAP[name] ?? Circle;
}