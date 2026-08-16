import {
  Stethoscope,
  Brush,
  ShieldCheck,
  Boxes,
  Landmark,
  Bug,
  Flame,
  Compass,
  Sparkles,
  Workflow,
  Bot,
  Building2,
  LayoutTemplate,
  Wrench,
  Film,
  BookOpen,
  type LucideIcon,
} from "lucide-react";

/** Maps the `icon` string on a Project to its lucide component. */
const ICONS: Record<string, LucideIcon> = {
  Stethoscope,
  Brush,
  ShieldCheck,
  Boxes,
  Landmark,
  Bug,
  Flame,
  Compass,
  Sparkles,
  Workflow,
  Bot,
  Building2,
  LayoutTemplate,
  Wrench,
  Film,
  BookOpen,
};

export function iconFor(name: string): LucideIcon {
  return ICONS[name] ?? Boxes;
}
