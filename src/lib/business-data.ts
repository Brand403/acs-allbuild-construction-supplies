import {
  BatteryCharging,
  CalendarCheck,
  CheckCircle2,
  ClipboardCheck,
  Facebook,
  FileCheck2,
  Globe2,
  HardHat,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  TimerReset,
  Wrench,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const BOOKING_PATH = "/contact#book";

export const BUSINESS = {
  name: "Newgen Engineering Services",
  shortName: "Newgen",
  tagline: "Engineering Beyond Expectation",
  descriptor: "Licensed solar, electrical, and mechanical engineers",
  locationLabel: "Iloilo & Capiz, PH",
  primaryPhone: "0962 541 7146",
  secondaryPhone: "0909 886 3869",
  email: "newgen.engr@gmail.com",
  address: "Sta. Barbara, Iloilo City · Dumarao, Capiz",
  hours: "Monday - Saturday · 8:00 AM - 6:00 PM",
  emergency: "Emergency service available by request",
  mapEmbed:
    "https://www.openstreetmap.org/export/embed.html?bbox=121.85%2C10.55%2C123.10%2C11.85&layer=mapnik&marker=10.82%2C122.53",
} as const;

export function formatPhoneHref(phone: string) {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("0")) return `tel:+63${digits.slice(1)}`;
  if (digits.startsWith("63")) return `tel:+${digits}`;
  return `tel:${digits}`;
}

export const CONTACT_METHODS: {
  label: string;
  value: string;
  href?: string;
  detail: string;
  icon: LucideIcon;
}[] = [
  {
    label: "Call",
    value: BUSINESS.primaryPhone,
    href: formatPhoneHref(BUSINESS.primaryPhone),
    detail: "Fastest for urgent site visits and service calls.",
    icon: Phone,
  },
  {
    label: "Email",
    value: BUSINESS.email,
    href: `mailto:${BUSINESS.email}`,
    detail: "Send plans, photos, load details, or a bill sample.",
    icon: Mail,
  },
  {
    label: "Offices",
    value: BUSINESS.address,
    detail: "Local teams serving Panay from Iloilo and Capiz.",
    icon: MapPin,
  },
  {
    label: "Hours",
    value: BUSINESS.hours,
    detail: BUSINESS.emergency,
    icon: CalendarCheck,
  },
];

export const PROFILE_LINKS: {
  name: string;
  label: string;
  caption: string;
  href: string;
  icon: LucideIcon;
}[] = [
  {
    name: "Google",
    label: "Google Business",
    caption: "Find directions, hours, and customer feedback.",
    href: "https://www.google.com/search?q=Newgen+Engineering+Services+Iloilo",
    icon: Globe2,
  },
  {
    name: "Facebook",
    label: "Facebook",
    caption: "Message the team and see recent project updates.",
    href: "https://facebook.com",
    icon: Facebook,
  },
  {
    name: "BBB",
    label: "BBB profile",
    caption: "Business profile reference for accountability checks.",
    href: "https://www.bbb.org/search?find_text=Newgen%20Engineering%20Services",
    icon: ShieldCheck,
  },
  {
    name: "BuildZoom",
    label: "BuildZoom",
    caption: "Contractor profile search for project due diligence.",
    href: "https://www.buildzoom.com/search?q=Newgen%20Engineering%20Services",
    icon: HardHat,
  },
];

export const STATS = [
  { value: "17+", label: "Panay communities served" },
  { value: "5.0", label: "Target client experience" },
  { value: "4", label: "Core engineering services" },
  { value: "100%", label: "Licensed-engineer oversight" },
] as const;

export const SERVICE_AREAS = [
  "Iloilo City",
  "Sta. Barbara",
  "Pavia",
  "Oton",
  "San Miguel",
  "Cabatuan",
  "Leganes",
  "Zarraga",
  "Jaro",
  "Molo",
  "Dumarao",
  "Cuartero",
  "Sigma",
  "Dao",
  "Mambusao",
  "Jamindan",
  "Tapaz",
  "Roxas City",
  "Panitan",
  "Pilar",
  "Aklan",
  "Antique",
  "Guimaras",
  "Northern Iloilo",
  "Southern Capiz",
] as const;

export const TRUST_POINTS = [
  {
    title: "Fast local response",
    copy: "Iloilo and Capiz teams can assess sites without routing you through a distant call center.",
    icon: TimerReset,
  },
  {
    title: "Reliable engineering",
    copy: "Electrical and mechanical work is scoped, supervised, and reviewed by licensed professionals.",
    icon: HardHat,
  },
  {
    title: "Honest quotes",
    copy: "You get a clear recommendation, negotiable estimate, and no-obligation next step.",
    icon: ClipboardCheck,
  },
] as const;

export const ABOUT_ITEMS = [
  {
    title: "Engineered around your site",
    copy: "We size systems around real loads, roof conditions, local weather, and utility requirements instead of selling one-size-fits-all packages.",
  },
  {
    title: "Signed-off technical work",
    copy: "Every solar, electrical, HVAC, and MEP project is backed by licensed engineering judgment and documented installation standards.",
  },
  {
    title: "Materials you can trace",
    copy: "Panels, batteries, breakers, and major components are selected for warranty support, serviceability, and long-term performance.",
  },
  {
    title: "Support after turnover",
    copy: "Because our team is local to Panay, you have someone nearby for maintenance, warranty checks, and future upgrades.",
  },
] as const;

export const PROCESS_STEPS = [
  {
    title: "Site check",
    copy: "We review your load, roof or equipment location, existing wiring, and practical project constraints.",
    icon: MapPin,
  },
  {
    title: "Engineer the plan",
    copy: "A Newgen engineer prepares the recommended scope, materials, safety notes, and transparent estimate.",
    icon: FileCheck2,
  },
  {
    title: "Install and support",
    copy: "Our team completes the work, tests performance, turns over documentation, and remains available locally.",
    icon: Wrench,
  },
] as const;

export const FAQS = [
  {
    question: "Do you provide free estimates?",
    answer:
      "Yes. Newgen offers a free consultation and site assessment for solar, aircon, electrical, and mechanical projects across our service area.",
  },
  {
    question: "Can you help with net-metering paperwork?",
    answer:
      "Yes. For eligible solar projects, we can guide the documentation and utility coordination needed for net-metering application support.",
  },
  {
    question: "Do you supply solar materials only?",
    answer:
      "Yes. We can supply panels, batteries, inverters, racking, breakers, cables, and related components with proper documentation.",
  },
  {
    question: "Which areas do you serve?",
    answer:
      "Our regular coverage includes Iloilo City, Sta. Barbara, Dumarao, Capiz, and nearby municipalities, with larger projects across Panay and Western Visayas.",
  },
  {
    question: "What should I prepare before contacting you?",
    answer:
      "Photos of the site, your latest electric bill, preferred service, location, and target timeline help us give a faster and more useful first recommendation.",
  },
] as const;

export const REVIEWS = [
  {
    name: "Mark & Liza Villanueva",
    role: "Homeowner · Sta. Barbara, Iloilo",
    service: "Solar Installation",
    quote:
      "Our 5 kW rooftop system was designed and installed in under a week. The first bill after turnover was dramatically lower, and the team explained every handover step.",
  },
  {
    name: "Engr. Rey Sarmiento",
    role: "Facility Manager · Iloilo City",
    service: "Electrical Upgrade",
    quote:
      "We used Newgen for a three-phase panel upgrade and aircon retrofit. Signed plans, clean cabling, honest pricing, and a contractor we can call again.",
  },
  {
    name: "Marissa Dominguez",
    role: "Business Owner · Dumarao, Capiz",
    service: "Hybrid Solar + Battery",
    quote:
      "They installed our hybrid solar and battery backup. We have local support now, which matters when you need someone to actually show up.",
  },
  {
    name: "Fr. Antonio Salazar",
    role: "Parish · Pavia, Iloilo",
    service: "Solar Design",
    quote:
      "Newgen handled the technical process from survey through commissioning. The recommendation was practical, not pushy, and the parish can monitor output clearly.",
  },
  {
    name: "Kristine Bacay",
    role: "Homeowner · Oton, Iloilo",
    service: "Aircon Installation",
    quote:
      "Two split-type units were installed the same day, properly tested, and cleaned up after. No leaks, no drama, and the pricing was upfront.",
  },
  {
    name: "Ronaldo Trinidad",
    role: "Restaurant Owner · Roxas City",
    service: "Electrical & Mechanical",
    quote:
      "Full commercial kitchen rewiring was handled with signed plans and a tidy turnover. Passing inspection on the first try saved us real time.",
  },
] as const;

export const SERVICE_CHOICES = [
  {
    label: "Solar design",
    hint: "PV design, install, net-metering",
    value: "Solar System Design & Installation",
    icon: Sun,
  },
  {
    label: "Solar supply",
    hint: "Panels, batteries, inverters",
    value: "Solar Panels & Battery Supply",
    icon: BatteryCharging,
  },
  {
    label: "Aircon",
    hint: "Install, service, cleaning",
    value: "Aircon Installation",
    icon: Sparkles,
  },
  {
    label: "Electrical / MEP",
    hint: "Wiring, plans, panels, audits",
    value: "Electrical & Mechanical Services",
    icon: Zap,
  },
  {
    label: "Something else",
    hint: "Tell us what you need",
    value: "Something else",
    icon: MessageCircle,
  },
] as const;

export const TIME_OPTIONS = [
  "Morning · 8:00 AM - 11:00 AM",
  "Midday · 11:00 AM - 2:00 PM",
  "Afternoon · 2:00 PM - 5:00 PM",
  "After-hours call",
] as const;

export const REVIEW_SUMMARY = {
  rating: "5.0",
  count: "Verified client feedback",
  note: "Consistent five-star service target across solar, aircon, and electrical projects.",
  icon: Star,
} as const;

export const CONSULTATION_PROMISES = [
  "Free site check",
  "Honest recommendation",
  "Negotiable quote",
  "Zero obligation",
] as const;

export const FORM_SUCCESS = {
  title: "Request received",
  copy: "A Newgen engineer will review your details and get back to you within one business day.",
  icon: CheckCircle2,
} as const;
