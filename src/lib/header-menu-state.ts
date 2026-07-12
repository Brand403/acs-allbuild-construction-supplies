export type MenuName = "services" | "about";

export function toggleMenu(current: MenuName | null, requested: MenuName): MenuName | null {
  return current === requested ? null : requested;
}

export function closeMenu(): null {
  return null;
}
