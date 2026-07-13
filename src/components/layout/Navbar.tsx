"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { useScrollDirection } from "@/hooks/useScrollDirection";
import { navLinks } from "@/lib/data";
import { useTranslation } from "@/hooks/useTranslation";
import { useLanguage } from "@/contexts/LanguageContext";
import ThemeToggle from "@/components/ui/ThemeToggle";
import MobileMenu from "./MobileMenu";
import ScrollProgress from "./ScrollProgress";

export default function Navbar() {
  const pathname = usePathname();
  const { scrollDirection, isAtTop } = useScrollDirection();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { t } = useTranslation();
  const { language, toggleLanguage } = useLanguage();

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const navbarBg = isAtTop
    ? "bg-transparent"
    : "bg-background/80 backdrop-blur-xl border-b border-border/50 shadow-sm";

  const navbarTranslate =
    scrollDirection === "down" && !mobileOpen ? "-translate-y-full" : "translate-y-0";

  return (
    <>
      <ScrollProgress />

      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navbarBg} ${navbarTranslate}`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="group flex items-center gap-2">
              <motion.div
                className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-primary"
                whileHover={{ rotate: 12, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <span className="text-sm font-bold text-white font-display">
                  PA
                </span>
              </motion.div>
              <span className="hidden sm:block text-lg font-display font-semibold text-text-primary">
                Portfolio
              </span>
            </Link>

            {/* Desktop nav links */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative px-4 py-2 text-sm font-medium transition-colors duration-200 rounded-lg
                      ${
                        isActive
                          ? "text-primary"
                          : "text-text-secondary hover:text-text-primary hover:bg-surface"
                      }
                    `}
                  >
                    {t.nav[link.label.toLowerCase() as keyof typeof t.nav] || link.label}
                    {isActive && (
                      <motion.div
                        className="absolute bottom-0 left-1/2 h-[2px] w-6 -translate-x-1/2 rounded-full bg-primary"
                        layoutId="navbar-indicator"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right section: Lang toggle + Theme toggle + Hamburger */}
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={toggleLanguage}
                className="relative flex h-10 w-10 items-center justify-center rounded-lg text-text-secondary hover:bg-surface hover:text-text-primary transition-colors focus:outline-none"
                aria-label="Toggle language"
              >
                <span className="font-display font-bold text-sm uppercase">
                  {language}
                </span>
              </button>
              <ThemeToggle />

              {/* Hamburger (mobile only) */}
              <button
                className="md:hidden relative w-10 h-10 flex flex-col items-center justify-center gap-[5px] rounded-lg
                           hover:bg-surface transition-colors"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle menu"
                aria-expanded={mobileOpen}
              >
                <motion.span
                  className="block h-[2px] w-5 bg-text-primary rounded-full"
                  animate={{
                    rotate: mobileOpen ? 45 : 0,
                    y: mobileOpen ? 3.5 : 0,
                  }}
                  transition={{ duration: 0.2 }}
                />
                <motion.span
                  className="block h-[2px] w-5 bg-text-primary rounded-full"
                  animate={{
                    rotate: mobileOpen ? -45 : 0,
                    y: mobileOpen ? -3.5 : 0,
                  }}
                  transition={{ duration: 0.2 }}
                />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu overlay */}
      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        pathname={pathname}
      />
    </>
  );
}
