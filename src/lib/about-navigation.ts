import { Building2, Home, MapPin, ShieldCheck } from "lucide-react";

export const ABOUT_LINKS = [
  {
    to: "/about",
    hash: undefined,
    title: "About us",
    description: "Meet the Panay-based engineering team.",
    icon: Building2,
  },
  {
    to: "/service-area",
    hash: undefined,
    title: "Service area",
    description: "See where our crews work across Iloilo and Capiz.",
    icon: MapPin,
  },
  {
    to: "/about",
    hash: "why-choose-us",
    title: "Why choose us",
    description: "Licensed, local, and accountable engineering.",
    icon: ShieldCheck,
  },
  {
    to: "/about",
    hash: "mission-vision",
    title: "Mission & vision",
    description: "The standard behind Engineering Beyond Expectation.",
    icon: Home,
  },
] as const;

export function hashTargetId(hash: string): string | null {
  const target = hash.replace(/^#/, "");
  return target || null;
}
