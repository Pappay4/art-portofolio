"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { easing, duration, stagger } from "@/lib/motionConfig";
import { useTranslation } from "@/hooks/useTranslation";

export default function ProjectMobileNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("Illust");
  const { t } = useTranslation();

  const links = [
    { label: "Illust", count: 93 },
    { label: "Anim", count: 5 },
    { label: "Art", count: 3 },
    { label: "Exhib", count: 4 },
    { label: "About", count: null },
  ];

  // Lock scroll when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      {/* Sticky Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: duration.normal, ease: easing.expo }}
        className="fixed z-[910] top-[38px] left-0 w-full px-5 flex justify-between items-center sm:hidden pointer-events-auto mix-blend-difference text-white"
      >
        <Link href="/about" className="text-[11px] font-medium uppercase tracking-widest flex-1">
          {t.projectMinimal.about}
        </Link>
        <div className="flex-1 flex justify-center items-center">
          <Link href="/" className="relative w-20 h-5">
            <Image src="/Gallery/logo.png" alt="UNOLEP Logo" fill className="object-contain" priority />
          </Link>
        </div>
        <div className="flex-1 text-right">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-[11px] font-medium uppercase tracking-widest outline-none cursor-pointer"
          >
            {menuOpen ? t.projectMinimal.close : t.projectMinimal.menu}
          </button>
        </div>
      </motion.header>

      {/* Fullscreen Overlay Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(24px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            transition={{ duration: duration.normal, ease: easing.expo }}
            className="fixed inset-0 z-[900] bg-white/95 flex flex-col items-center justify-center pointer-events-auto"
          >
            <nav className="flex flex-col items-center gap-8">
              {links.map((link, i) => {
                const isActive = activeLink === link.label;
                const displayLabel = link.label === "About" ? t.projectMinimal.about : link.label;
                return (
                  <motion.div
                    key={link.label}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20, transition: { delay: (links.length - 1 - i) * stagger.fast, duration: duration.normal, ease: easing.expo } }}
                    transition={{
                      delay: i * stagger.normal,
                      duration: duration.normal,
                      ease: easing.expo
                    }}
                  >
                    <Link
                      href={link.label === "About" ? "/about" : "#"}
                      onClick={(e) => {
                        if (link.label !== "About") {
                          e.preventDefault();
                          setActiveLink(link.label);
                          setMenuOpen(false);
                        } else {
                          setMenuOpen(false);
                        }
                      }}
                      className="group relative flex items-center gap-3 w-fit"
                    >
                      {isActive && link.label !== "About" && (
                        <motion.div
                          layoutId="mobileActiveIndicator"
                          className="absolute -left-6 top-1/2 -translate-y-1/2 w-2 h-[60%] bg-[var(--mono-text-on)] rounded-full"
                          transition={easing.spring}
                        />
                      )}
                      <span className={`text-lg uppercase tracking-[0.2em] transition-colors duration-300 ${isActive ? "text-[var(--mono-text-on)] font-bold" : "text-[var(--mono-text-muted)] group-hover:text-[var(--mono-text-on)] font-medium"
                        }`}>
                        {displayLabel}
                      </span>
                      {link.count !== null && (
                        <span className="text-xs text-[var(--mono-border)] group-hover:text-[var(--mono-text-muted)] transition-colors duration-300">
                          {link.count}
                        </span>
                      )}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ delay: links.length * stagger.normal, duration: duration.normal, ease: easing.expo }}
              className="absolute bottom-10 flex gap-6 text-[11px] uppercase tracking-widest font-medium text-[var(--mono-text-muted)]"
            >
              <button className="hover:text-[var(--mono-text-on)] transition-colors duration-300 cursor-pointer">
                {t.projectMinimal.older}
              </button>
              <button className="text-[var(--mono-text-on)] italic font-bold cursor-pointer">
                {t.projectMinimal.newer}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
