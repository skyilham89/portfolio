"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

// The theme lives in data-theme on <html>. The script in layout.tsx sets it
// before the first paint, so the page never flashes the wrong colours.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

const isDark = () => document.documentElement.dataset.theme === "dark";

export default function ThemeToggle() {
  const dark = useSyncExternalStore(subscribe, isDark, () => false);

  const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement;
    const theme = isDark() ? "light" : "dark";
    const apply = () => {
      root.dataset.theme = theme;
    };

    // The new theme spreads out from the button where the browser supports it.
    if (
      document.startViewTransition &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const box = e.currentTarget.getBoundingClientRect();
      root.style.setProperty("--wipe-x", `${box.left + box.width / 2}px`);
      root.style.setProperty("--wipe-y", `${box.top + box.height / 2}px`);
      root.classList.add("theme-wipe");
      document
        .startViewTransition(apply)
        .finished.finally(() => root.classList.remove("theme-wipe"));
    } else {
      apply();
    }

    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Storage can be blocked. The choice then lasts until the next page load.
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Dark mode"
      aria-pressed={dark}
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
      className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border bg-card transition-colors hover:border-foreground"
    >
      <Moon size={18} aria-hidden className="dark:hidden" />
      <Sun size={18} aria-hidden className="hidden dark:block" />
    </button>
  );
}
