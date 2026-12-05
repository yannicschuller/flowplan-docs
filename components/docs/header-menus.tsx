"use client";
import { useEffect } from "react";

// The header's two menus ("Produkt ▾", "Ressourcen ▾", site-frame.tsx) are
// <details> elements and open without JavaScript. This only tidies up as on
// the website: opening one closes the other, a click elsewhere or Escape
// closes them, and Escape gives the focus back to the menu's button.
export function HeaderMenus() {
  useEffect(() => {
    const menus = () => [...document.querySelectorAll<HTMLDetailsElement>("details[data-header-menu]")];
    const onToggle = (event: Event) => {
      const menu = event.target as HTMLDetailsElement;
      if (menu.open) for (const other of menus()) if (other !== menu) other.open = false;
    };
    const onPointer = (event: PointerEvent) => {
      for (const menu of menus()) if (menu.open && !menu.contains(event.target as Node)) menu.open = false;
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      for (const menu of menus())
        if (menu.open) {
          if (menu.contains(document.activeElement)) menu.querySelector("summary")?.focus();
          menu.open = false;
        }
    };
    const list = menus();
    list.forEach((menu) => menu.addEventListener("toggle", onToggle));
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      list.forEach((menu) => menu.removeEventListener("toggle", onToggle));
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);
  return null;
}
