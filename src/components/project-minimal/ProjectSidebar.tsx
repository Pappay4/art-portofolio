"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import { easing, duration, stagger } from "@/lib/motionConfig";
import { useTranslation } from "@/hooks/useTranslation";

export default function ProjectSidebar() {
  const [activeLink, setActiveLink] = useState("Illust");
  const { t } = useTranslation();
  
  const links = [
    { label: "Illust", count: 93 },
    { label: "Anim", count: 5 },
    { label: "Art", count: 3 },
    { label: "Exhib", count: 4 },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: duration.normal, ease: easing.expo }}
      className="fixed z-[900] left-[50px] top-[50px] hidden sm:flex flex-col justify-between w-[110px] h-[calc(100dvh-100px)] pointer-events-auto"
    >
      {/* Top Section */}
      <div className="flex flex-col gap-10">
        {/* Logo */}
        <motion.div
           initial={{ opacity: 0, y: -10 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: duration.normal, ease: easing.expo }}
         >
           <Link href="/" className="block relative w-20 h-5">
             <Image src="/Gallery/logo.png" alt="UNOLEP Logo" fill className="object-contain object-left" priority />
           </Link>
         </motion.div>

        {/* Top Links */}
        <nav className="flex flex-col gap-3">
        {links.map((link, i) => {
          const isActive = activeLink === link.label;
          return (
            <motion.div
              key={link.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * stagger.normal, duration: duration.normal, ease: easing.expo }}
            >
              <Link
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setActiveLink(link.label);
                }}
                className="group relative flex items-center gap-2 w-fit py-1"
              >
                {isActive && (
                  <motion.div
                    layoutId="sidebarActiveIndicator"
                    className="absolute -left-3 top-1/2 -translate-y-1/2 w-1 h-[60%] bg-[var(--mono-text-on)] rounded-full"
                    transition={easing.spring}
                  />
                )}
                <motion.span 
                  className={`text-[11px] uppercase tracking-widest transition-colors duration-300 ${
                    isActive ? "text-[var(--mono-text-on)] font-bold" : "text-[var(--mono-text-muted)] group-hover:text-[var(--mono-text-on)] font-medium"
                  }`}
                  whileHover={{ x: 2 }}
                  transition={easing.spring}
                >
                  {link.label}
                </motion.span>
                <span className="text-[10px] text-[var(--mono-border)] group-hover:text-[var(--mono-text-muted)] transition-colors duration-300">
                  {link.count}
                </span>
              </Link>
            </motion.div>
          );
        })}
        </nav>
      </div>

      {/* Bottom Links */}
      <div className="flex flex-col gap-4">
        {/* Profile Picture */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: duration.normal, ease: easing.expo }}
        >
          <Link href="/about" className="block relative w-10 h-10 mb-2 rounded-full overflow-hidden border border-[var(--mono-border)] hover:border-[var(--mono-text-on)] transition-colors duration-300">
            <Image src="/Gallery/Profile.jpg" alt="Profile" fill className="object-cover" />
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: duration.normal, ease: easing.expo }}
        >
          <Link
            href="/about"
            className="text-[11px] text-[var(--mono-text-muted)] hover:text-[var(--mono-text-on)] font-medium uppercase tracking-widest transition-colors duration-300 block w-fit"
          >
            <motion.span whileHover={{ x: 2 }} transition={easing.spring} className="block">
              {t.projectMinimal.about}
            </motion.span>
          </Link>
        </motion.div>

        <motion.div 
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ delay: 0.5, duration: duration.normal, ease: easing.expo }}
          className="w-8 h-px bg-[var(--mono-border)] origin-left" 
        />

        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: duration.normal, ease: easing.expo }}
          className="flex flex-col gap-2 text-[11px] uppercase tracking-widest font-medium text-[var(--mono-text-muted)]"
        >
          <motion.button 
            whileHover={{ x: 2 }} 
            transition={easing.spring}
            className="text-left hover:text-[var(--mono-text-on)] transition-colors duration-300 w-fit cursor-pointer"
          >
            {t.projectMinimal.older}
          </motion.button>
          <motion.button 
            whileHover={{ x: 2 }} 
            transition={easing.spring}
            className="text-left text-[var(--mono-text-on)] italic font-bold w-fit cursor-pointer"
          >
            {t.projectMinimal.newer}
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
}


