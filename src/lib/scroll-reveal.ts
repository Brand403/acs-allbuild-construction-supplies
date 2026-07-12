export const REVEAL_SELECTOR = [
  "main h1",
  "main h2",
  "main h3",
  "main p",
  "main blockquote",
  "main figcaption",
  "main [data-reveal]",
].join(", ");

export const REVEAL_TEXT_LEAF_SELECTOR = "main section *";
export const EXCLUDED_REVEAL_ANCESTORS = "button, nav, form, [role='dialog'], [data-hero-reveal]";

export function revealDelay(index: number): number {
  return Math.min(index * 45, 240);
}
