"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";

// `section` is the matching section on the home page, used to highlight the
// link while scrolling. `path` marks links that have their own page.
const LINKS = [
  { label: "Work", href: "/case-studies", path: "/case-studies", section: "work" },
  { label: "Designs", href: "/designs", path: "/designs", section: "designs" },
  { label: "About", href: "/about", path: "/about", section: "about" },
  { label: "Process", href: "/#process", section: "process" },
  { label: "Contact", href: "/#contact", section: "contact" },
];

type NavLinkProps = {
  href: string;
  section?: string;
  className: string;
  onClick?: () => void;
  "aria-current"?: "true";
  children: React.ReactNode;
};

// On the home page, links with a section are plain in-page anchors, so the
// browser does the scrolling. next/link changes the address without scrolling
// when the site is served from /portfolio/ with a trailing slash.
function NavLink({ href, section, ...props }: NavLinkProps) {
  const onHome = usePathname() === "/";
  return onHome && section ? <a href={`#${section}`} {...props} /> : <Link href={href} {...props} />;
}

export default function Navigation() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState("");
  const [hidden, setHidden] = useState(false);
  // True while a menu link is scrolling the page, so the header stays put.
  const following = useRef(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      let current = "";
      for (const link of LINKS) {
        const el = link.section && document.getElementById(link.section);
        if (el && el.getBoundingClientRect().top <= 112) {
          current = link.section!;
        }
      }
      // The last section can be too short to reach the top of the screen.
      const last = LINKS[LINKS.length - 1].section!;
      if (
        document.getElementById(last) &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      ) {
        current = last;
      }
      setSection(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  // Slides the header away while scrolling down and brings it back on the way up.
  useEffect(() => {
    let last = window.scrollY;
    let timer = 0;
    const hasScrollEnd = "onscrollend" in window;
    const onScroll = () => {
      const y = window.scrollY;
      if (following.current) {
        last = y;
        if (!hasScrollEnd) {
          clearTimeout(timer);
          timer = window.setTimeout(release, 400);
        }
        return;
      }
      // Ignore tiny movements, such as a finger resting on the screen.
      if (Math.abs(y - last) < 8) return;
      setHidden(y > last && y > 160);
      last = y;
    };
    const release = () => {
      following.current = false;
      last = window.scrollY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scrollend", release);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scrollend", release);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const isActive = (link: (typeof LINKS)[number]) =>
    pathname === "/"
      ? !!link.section && link.section === section
      : !!link.path && pathname.startsWith(link.path);

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      onClick={(e) => {
        if (!(e.target as Element).closest('a[href^="#"]')) return;
        following.current = true;
        setHidden(false);
      }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3" : "py-5"
      } ${
        // Keyboard users always see the header while they are in it.
        hidden && !open ? "-translate-y-full has-[:focus-visible]:translate-y-0" : ""
      }`}
    >
      <div className="mx-auto flex max-w-[1320px] items-center justify-between px-5 md:px-10">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className={`flex min-h-11 items-center gap-2 rounded-full px-4 transition-all duration-300 ${
            scrolled ? "bg-foreground text-background focus-visible:outline-foreground" : "-ml-4 text-foreground"
          }`}
        >
          <span className="size-2 rounded-full bg-accent ring-1 ring-foreground/30" />
          <span className="font-mono text-[14px]">muhamad_ilham</span>
          <span className="sr-only">, home</span>
        </Link>

        <nav
          aria-label="Main"
          className={`hidden items-center gap-1 rounded-full border border-border px-2 py-1.5 backdrop-blur-md transition-colors lg:flex ${
            scrolled ? "bg-card/90" : "bg-card/40"
          }`}
        >
          {LINKS.map((link) => (
            <NavLink
              key={link.label}
              href={link.href}
              section={link.section}
              aria-current={isActive(link) ? "true" : undefined}
              className={`relative rounded-full px-4 py-2 text-[15px] transition-colors ${
                isActive(link)
                  ? "text-on-accent focus-visible:outline-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {isActive(link) && (
                <motion.span
                  // One pill per page: it slides between links while scrolling,
                  // but not across a page change, where the scroll jump throws it off.
                  key={pathname}
                  layoutId={`nav-pill-${pathname}`}
                  className="absolute inset-0 rounded-full bg-accent ring-1 ring-inset ring-on-accent/55"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative">{link.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <NavLink
            href="/#contact"
            section="contact"
            className="hidden rounded-full bg-accent px-5 py-3 text-[15px] text-on-accent ring-1 ring-inset ring-on-accent/55 focus-visible:outline-foreground transition-transform hover:-translate-y-0.5 lg:block"
          >
            Let&apos;s talk
          </NavLink>
  
          <button
            type="button"
            ref={menuButton}
            onClick={() => setOpen((v) => !v)}
            className="flex size-11 items-center justify-center rounded-full border border-border bg-card lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls={open ? "mobile-menu" : undefined}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Main"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="mx-5 mt-3 overflow-hidden rounded-2xl border border-border bg-card p-3 lg:hidden"
          >
            {LINKS.map((link) => (
              <NavLink
                key={link.label}
                href={link.href}
              section={link.section}
              aria-current={isActive(link) ? "true" : undefined}
                onClick={() => setOpen(false)}
                className={`block rounded-xl px-4 py-3 font-display text-[18px] transition-colors ${
                  isActive(link)
                    ? "bg-accent text-on-accent ring-1 ring-inset ring-on-accent/55 focus-visible:outline-foreground"
                    : "hover:bg-secondary"
                }`}
              >
                {link.label}
              </NavLink>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
