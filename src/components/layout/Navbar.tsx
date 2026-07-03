"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { siteConfig } from "@/data/config";
import { cn } from "@/lib/utils";

const anchorIds = siteConfig.nav
  .filter((item) => item.href.startsWith("#"))
  .map((item) => item.href.replace("#", ""));

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastScrollY = useRef(0);
  const pathname = usePathname();
  const activeId = useScrollSpy(anchorIds);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 10);
      setHidden(y > lastScrollY.current && y > 80);
      lastScrollY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.header
        className={cn(
          "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
          isScrolled ? "glass shadow-sm" : "bg-transparent"
        )}
        animate={{ y: hidden ? -100 : 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        <nav className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => { e.preventDefault(); handleNavClick("#hero"); }}
            className="text-base font-bold tracking-tight text-[var(--clr-text)] hover:text-[var(--clr-accent)] transition-colors"
            style={{ fontFamily: "var(--font-display-var)" }}
          >
            {siteConfig.name}
          </a>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-1">
            {siteConfig.nav.map((item) => {
              const isAnchor = item.href.startsWith("#");
              const isActive = isAnchor
                ? activeId === item.href.replace("#", "")
                : pathname === item.href;
              return (
                <li key={item.href}>
                  {isAnchor ? (
                    <a
                      href={item.href}
                      onClick={(e) => { e.preventDefault(); handleNavClick(item.href); }}
                      className={cn(
                        "px-3 py-1.5 text-sm rounded-md transition-colors",
                        isActive ? "text-[var(--clr-accent)] font-medium" : "text-[var(--clr-muted)] hover:text-[var(--clr-text)]"
                      )}
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "px-3 py-1.5 text-sm rounded-md transition-colors",
                        isActive ? "text-[var(--clr-accent)] font-medium" : "text-[var(--clr-muted)] hover:text-[var(--clr-text)]"
                      )}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Right controls */}
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href={siteConfig.resumeUrl}
              className="hidden md:inline-flex items-center gap-1.5 px-4 py-1.5 text-sm font-medium rounded-lg bg-[var(--clr-accent)] text-white hover:bg-[var(--clr-accent-h)] transition-colors"
            >
              Resume
            </a>
            {/* Mobile hamburger */}
            <button
              className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg text-[var(--clr-muted)] hover:bg-[var(--clr-surface-up)] transition-colors"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              className="fixed right-0 top-0 bottom-0 z-50 w-72 bg-[var(--clr-surface)] shadow-xl flex flex-col p-6"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <div className="flex items-center justify-between mb-8">
                <span
                  className="text-base font-bold text-[var(--clr-text)]"
                  style={{ fontFamily: "var(--font-display-var)" }}
                >
                  {siteConfig.name}
                </span>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="w-8 h-8 flex items-center justify-center rounded-lg text-[var(--clr-muted)] hover:bg-[var(--clr-surface-up)]"
                  aria-label="Close menu"
                >
                  <X size={18} />
                </button>
              </div>
              <ul className="flex flex-col gap-1 flex-1">
                {siteConfig.nav.map((item) => {
                  const isAnchor = item.href.startsWith("#");
                  return (
                    <li key={item.href}>
                      {isAnchor ? (
                        <a
                          href={item.href}
                          onClick={(e) => { e.preventDefault(); handleNavClick(item.href); }}
                          className="block px-3 py-2.5 text-sm rounded-lg text-[var(--clr-muted)] hover:text-[var(--clr-text)] hover:bg-[var(--clr-surface-up)] transition-colors"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <Link
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className="block px-3 py-2.5 text-sm rounded-lg text-[var(--clr-muted)] hover:text-[var(--clr-text)] hover:bg-[var(--clr-surface-up)] transition-colors"
                        >
                          {item.label}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
              <a
                href={siteConfig.resumeUrl}
                className="mt-4 flex items-center justify-center px-4 py-2.5 text-sm font-medium rounded-lg bg-[var(--clr-accent)] text-white hover:bg-[var(--clr-accent-h)] transition-colors"
              >
                Download Resume
              </a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
