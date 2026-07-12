export const PAGE_HERO_KEYS = [
  "home",
  "services",
  "about",
  "service-area",
  "reviews",
  "contact",
  "consultation",
] as const;

export type PageHeroKey = (typeof PAGE_HERO_KEYS)[number];

export interface PageHeroImage {
  src: string;
  alt: string;
  photographer: string;
  sourceUrl: string;
  position?: string;
}

export const PAGE_HERO_IMAGES: Record<PageHeroKey, PageHeroImage> = {
  home: {
    src: "/assets/pages/home-hero.webp",
    alt: "Modern building roof fitted with a clean photovoltaic solar panel system",
    photographer: "Stefan de Vries",
    sourceUrl: "https://www.pexels.com/photo/modern-home-with-rooftop-solar-panels-29206495/",
    position: "center",
  },
  services: {
    src: "/assets/pages/services-hero.webp",
    alt: "Precision mechanical equipment, controls, pipes, and gauges in an industrial facility",
    photographer: "Anna Shvets",
    sourceUrl: "https://www.pexels.com/photo/an-industrial-machine-in-a-factory-5953729/",
    position: "center",
  },
  about: {
    src: "/assets/pages/about-hero.webp",
    alt: "Detailed architectural and engineering plans arranged across a drafting table",
    photographer: "Marina Zvada",
    sourceUrl: "https://www.pexels.com/photo/detailed-architectural-blueprints-on-desk-34573691/",
    position: "center",
  },
  "service-area": {
    src: "/assets/pages/service-area-hero.webp",
    alt: "Aerial view across Jaro and the urban landscape of Iloilo City",
    photographer: "Janssen Panizales",
    sourceUrl: "https://www.pexels.com/photo/aerial-view-of-city-buildings-4190587/",
    position: "center",
  },
  reviews: {
    src: "/assets/pages/reviews-hero.webp",
    alt: "Residential neighborhood with multiple completed rooftop solar installations",
    photographer: "Marianne Rixhon",
    sourceUrl: "https://www.pexels.com/photo/houses-with-solar-panels-on-roofs-6233727/",
    position: "center bottom",
  },
  contact: {
    src: "/assets/pages/contact-hero.webp",
    alt: "Organized office desk with a telephone ready for direct project enquiries",
    photographer: "Ron Lach",
    sourceUrl:
      "https://www.pexels.com/photo/telephone-and-document-organizer-laying-on-office-desk-10347148/",
    position: "center",
  },
  consultation: {
    src: "/assets/pages/consultation-hero.webp",
    alt: "Quiet consultation table with conference telephone and an open meeting chair",
    photographer: "Vladimir Sladek",
    sourceUrl: "https://www.pexels.com/photo/modern-telephone-on-a-desk-in-office-10059345/",
    position: "center",
  },
};

export function getPageHeroImage(key: PageHeroKey) {
  return PAGE_HERO_IMAGES[key];
}
