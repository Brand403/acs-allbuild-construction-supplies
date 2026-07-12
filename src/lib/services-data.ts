import { Sun, BatteryCharging, Wind, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type ServiceSlug = "solar-design" | "solar-supply" | "aircon" | "electrical-mechanical";

export interface ServiceImage {
  src: string;
  alt: string;
  photographer: string;
  sourceUrl: string;
}

export interface ServiceDef {
  slug: ServiceSlug;
  path:
    | "/services/solar-design"
    | "/services/solar-supply"
    | "/services/aircon"
    | "/services/electrical-mechanical";
  title: string;
  shortTitle: string;
  tagline: string;
  icon: LucideIcon;
  accent: "brand" | "warm" | "ink" | "muted";
  overview: string;
  heroImage: ServiceImage;
  detailImage: ServiceImage;
  problem: string;
  solution: string;
  process: { step: string; detail: string }[];
  highlights: string[];
  cta: string;
}

export const SERVICES: ServiceDef[] = [
  {
    slug: "solar-design",
    path: "/services/solar-design",
    title: "Solar System Design & Installation",
    shortTitle: "Solar System Design",
    tagline: "Custom photovoltaic arrays engineered for maximum yield in Philippine weather.",
    icon: Sun,
    accent: "brand",
    overview:
      "End-to-end solar PV design and installation by licensed engineers. From site survey and load analysis to commissioning and monitoring, we deliver systems built for the Panay climate.",
    heroImage: {
      src: "/assets/services/solar-design-hero.webp",
      alt: "Residential rooftop fitted with a complete photovoltaic solar panel array",
      photographer: "Vladimir Srajber",
      sourceUrl:
        "https://www.pexels.com/photo/close-up-of-solar-panels-on-a-roof-of-a-house-17965455/",
    },
    detailImage: {
      src: "/assets/services/solar-design-detail.webp",
      alt: "Close view of aligned photovoltaic modules reflecting afternoon sunlight",
      photographer: "Kindel Media",
      sourceUrl: "https://www.pexels.com/photo/close-up-shot-of-solar-panels-9800003/",
    },
    problem:
      "Rising Meralco and electric cooperative rates, frequent outages, and generic solar kits that under-perform in tropical conditions.",
    solution:
      "A properly sized, code-compliant solar system engineered around your actual consumption, roof orientation, and shade profile — installed by PRC-licensed engineers.",
    process: [
      {
        step: "Site Assessment",
        detail: "Free on-site survey, roof measurement, and 12-month load review.",
      },
      {
        step: "Engineering Design",
        detail: "Custom string layout, inverter selection, and structural mounting plan.",
      },
      {
        step: "Permits & Procurement",
        detail: "We handle net-metering paperwork and source Tier-1 components.",
      },
      {
        step: "Installation & Commissioning",
        detail: "Certified installers, safety testing, and monitoring setup.",
      },
      {
        step: "After-Sales Support",
        detail: "Warranty service and preventive maintenance in your area.",
      },
    ],
    highlights: [
      "On-grid, off-grid, and hybrid systems",
      "Residential, commercial & agricultural",
      "Net-metering application support",
      "25-year panel warranty (Tier-1 brands)",
    ],
    cta: "Design My Solar System",
  },
  {
    slug: "solar-supply",
    path: "/services/solar-supply",
    title: "Supply of Solar Panels, Batteries & Materials",
    shortTitle: "Solar & Battery Supply",
    tagline: "Grade-A lithium storage, high-efficiency panels, and balance-of-system components.",
    icon: BatteryCharging,
    accent: "warm",
    overview:
      "Genuine, warranty-backed solar hardware sourced directly for installers, contractors, and DIY-capable clients across Panay. If you know what you need, we can supply it.",
    heroImage: {
      src: "/assets/services/solar-supply-hero.webp",
      alt: "Rows of high-efficiency photovoltaic panels ready for solar energy production",
      photographer: "Mark Stebnicki",
      sourceUrl: "https://www.pexels.com/photo/close-up-of-solar-panels-15751136/",
    },
    detailImage: {
      src: "/assets/services/solar-supply-detail.webp",
      alt: "Close-up of battery cells representing reliable stored electrical energy",
      photographer: "Hilary Halliwell",
      sourceUrl: "https://www.pexels.com/photo/close-up-photo-of-batteries-698485/",
    },
    problem:
      "Counterfeit panels, mislabeled battery capacities, and unavailable spare parts from unreliable resellers.",
    solution:
      "Direct sourcing from authorized distributors with proper documentation, warranty registration, and delivery to Iloilo, Capiz, and nearby provinces.",
    process: [
      {
        step: "Quote Request",
        detail: "Send us your BOM or system size — we'll return a itemized quote.",
      },
      {
        step: "Component Sizing",
        detail: "Optional engineering check to match panels, inverter, and batteries.",
      },
      {
        step: "Order & Delivery",
        detail: "Payment, warranty registration, and delivery scheduling.",
      },
      {
        step: "Handover Support",
        detail: "Datasheets, wiring diagrams, and phone support for your installer.",
      },
    ],
    highlights: [
      "Mono & bifacial PV panels",
      "LiFePO4 battery banks",
      "Hybrid & string inverters",
      "Racking, cables, breakers & MC4",
    ],
    cta: "Request a Supply Quote",
  },
  {
    slug: "aircon",
    path: "/services/aircon",
    title: "Aircon Installation & Servicing",
    shortTitle: "Aircon Installation",
    tagline: "Precision air conditioning installation and maintenance for homes and businesses.",
    icon: Wind,
    accent: "ink",
    overview:
      "Proper aircon installation extends unit life, cuts electricity cost, and prevents leaks. Our team handles split-type, cassette, and light-commercial systems with mechanical-engineer oversight.",
    heroImage: {
      src: "/assets/services/aircon-hero.webp",
      alt: "Modern outdoor air-conditioning unit mounted on a clean building exterior",
      photographer: "alpha innotec",
      sourceUrl: "https://www.pexels.com/photo/air-conditioner-on-outside-wall-20046692/",
    },
    detailImage: {
      src: "/assets/services/aircon-detail.webp",
      alt: "Outdoor inverter air-conditioning condenser installed against a building wall",
      photographer: "FOX",
      sourceUrl:
        "https://www.pexels.com/photo/view-of-the-air-conditioning-unit-outside-the-building-27134985/",
    },
    problem:
      "Poor installation causes refrigerant leaks, water damage, and 20–30% higher power bills within the first year.",
    solution:
      "Correct BTU sizing, proper vacuuming and pressure testing, and code-compliant electrical connections — done right the first time.",
    process: [
      {
        step: "Load Calculation",
        detail: "Room-by-room BTU sizing based on area, sun exposure, and occupancy.",
      },
      {
        step: "Site Prep",
        detail: "Bracket mounting, drainage routing, and electrical circuit verification.",
      },
      {
        step: "Installation",
        detail: "Copper flaring, nitrogen pressure test, vacuuming, and refrigerant charging.",
      },
      { step: "Commissioning", detail: "Performance test, cleanup, and client walkthrough." },
    ],
    highlights: [
      "Split-type, window, and cassette units",
      "Preventive maintenance & deep cleaning",
      "Refrigerant top-up & leak repair",
      "Light commercial & office installs",
    ],
    cta: "Book Aircon Installation",
  },
  {
    slug: "electrical-mechanical",
    path: "/services/electrical-mechanical",
    title: "Electrical & Mechanical Engineering Services",
    shortTitle: "Electrical & Mechanical",
    tagline: "Full-service MEP work: wiring, panels, maintenance, and system audits.",
    icon: Zap,
    accent: "muted",
    overview:
      "Licensed electrical and mechanical engineering for new builds, renovations, and industrial clients. From single-phase rewiring to three-phase panel upgrades, we sign, seal, and deliver.",
    heroImage: {
      src: "/assets/services/electrical-mechanical-hero.webp",
      alt: "Organized commercial electrical distribution board with breakers and metering",
      photographer: "smart-me AG",
      sourceUrl:
        "https://www.pexels.com/photo/high-voltage-electrical-panel-with-circuit-breakers-35573433/",
    },
    detailImage: {
      src: "/assets/services/electrical-mechanical-detail.webp",
      alt: "Detailed electrical control cabinet with protected wiring and terminal blocks",
      photographer: "Magda Ehlers",
      sourceUrl:
        "https://www.pexels.com/photo/detailed-interior-of-an-electrical-control-panel-28942196/",
    },
    problem:
      "Undersized wiring, overloaded panels, and undocumented modifications create fire risk and code violations.",
    solution:
      "PRC-licensed engineers producing signed plans, proper load computations, and grounded, code-compliant installations.",
    process: [
      {
        step: "Consultation",
        detail: "Scope review, site inspection, and preliminary load analysis.",
      },
      {
        step: "Design & Documentation",
        detail: "Signed and sealed electrical plans for permitting.",
      },
      { step: "Implementation", detail: "Wiring, panel installation, grounding, and testing." },
      { step: "Turnover", detail: "As-built documentation, safety certification, and warranty." },
    ],
    highlights: [
      "House wiring & rewiring",
      "Panel board upgrades (1-phase & 3-phase)",
      "Signed & sealed electrical plans",
      "Mechanical system installation",
    ],
    cta: "Request Engineering Quote",
  },
];

export function getService(slug: ServiceSlug): ServiceDef {
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) throw new Error(`Unknown service: ${slug}`);
  return s;
}

export function accentClasses(accent: ServiceDef["accent"]) {
  switch (accent) {
    case "brand":
      return { bg: "bg-brand/5", dot: "bg-brand", text: "text-brand" };
    case "warm":
      return { bg: "bg-accent-warm/10", dot: "bg-accent-warm", text: "text-brand" };
    case "ink":
      return { bg: "bg-zinc-900/5", dot: "bg-zinc-900", text: "text-zinc-900" };
    default:
      return { bg: "bg-zinc-900/5", dot: "bg-zinc-400", text: "text-zinc-500" };
  }
}
