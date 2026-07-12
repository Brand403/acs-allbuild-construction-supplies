export interface Project {
  title: string;
  description: string;
  image: string;
  alt: string;
  facebookUrl: string;
}

export const PROJECTS: Project[] = [
  {
    title: "Multi-plane rooftop solar array",
    description: "Roof-mounted solar modules arranged across a residential metal roof.",
    image: "/assets/projects/project-1.webp",
    alt: "Aerial view of solar panels installed across a green residential metal roof",
    facebookUrl: "https://www.facebook.com/share/1DZydT1WBW/",
  },
  {
    title: "Hybrid inverter and battery storage",
    description: "A wall-mounted Solis inverter paired with two LiFePO4 battery units.",
    image: "/assets/projects/project-2.webp",
    alt: "Solis hybrid inverter and two CST Energy battery units installed on an interior wall",
    facebookUrl: "https://www.facebook.com/share/1DSPTTJL3H/",
  },
  {
    title: "Residential rooftop solar installation",
    description: "Two solar panel banks positioned around the geometry of a tiled roof.",
    image: "/assets/projects/project-3.webp",
    alt: "Aerial view of two solar panel banks mounted on a brown residential roof",
    facebookUrl: "https://www.facebook.com/share/1Ypj8v4yMA/",
  },
  {
    title: "Compact solar and storage system",
    description:
      "A hybrid inverter, protected connections, and battery storage in one compact setup.",
    image: "/assets/projects/project-4.webp",
    alt: "Indoor Solis inverter, Newgen electrical enclosure, and CST Energy battery installation",
    facebookUrl: "https://www.facebook.com/share/1CW9j8oXfo/",
  },
  {
    title: "Six-panel residential array",
    description: "A balanced six-panel rooftop layout documented from above after installation.",
    image: "/assets/projects/project-5.webp",
    alt: "Aerial view of six solar panels installed across both sides of a residential roof",
    facebookUrl: "https://www.facebook.com/share/1DYiN3B482/",
  },
  {
    title: "Protected inverter installation",
    description:
      "A Solis inverter and protected Newgen electrical enclosure inside a dedicated cabinet.",
    image: "/assets/projects/project-6.webp",
    alt: "Solis inverter and Newgen electrical protection enclosure installed inside a metal cabinet",
    facebookUrl: "https://www.facebook.com/share/1NFTgsN24S/",
  },
];

export function previousProjectIndex(index: number, count: number): number {
  return (index - 1 + count) % count;
}

export function nextProjectIndex(index: number, count: number): number {
  return (index + 1) % count;
}
