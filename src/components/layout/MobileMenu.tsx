"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { navLinks } from "@/lib/data";
import { useTranslation } from "@/hooks/useTranslation";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  pathname: string;
}

const menuVariants = {
  closed: {
    opacity: 0,
    transition: { duration: 0.3, ease: "easeInOut" as const },
  },
  open: {
    opacity: 1,
    transition: { duration: 0.3, ease: "easeInOut" as const },
  },
};

const linkVariants = {
  closed: { opacity: 0, y: 20 },
  open: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.1 + i * 0.08,
      duration: 0.4,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
    },
  }),
};

const socialLinks = [
  { label: "GitHub", href: "https://github.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "Behance", href: "https://behance.net" },
  { label: "Dribbble", href: "https://dribbble.com" },
];

export default function MobileMenu({ isOpen, onClose, pathname }: MobileMenuProps) {
  const { t } = useTranslation();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-40 flex flex-col items-center justify-center"
          variants={menuVariants}
          initial="closed"
          animate="open"
          exit="closed"
          style={{
            backgroundColor: "var(--background)",
            backdropFilter: "blur(24px)",
          }}
        >
          {/* Nav links */}
          <nav className="flex flex-col items-center gap-8">
            {navLinks.map((link, i) => (
              <motion.div
                key={link.href}
                custom={i}
                variants={linkVariants}
                initial="closed"
                animate="open"
              >
                <Link
                  href={link.href}
                  onClick={onClose}
                  className={`text-3xl font-display font-semibold transition-colors duration-200 ${
                    pathname === link.href
                      ? "text-primary"
                      : "text-text-primary hover:text-primary"
                  }`}
                >
                  {t.nav[link.label.toLowerCase() as keyof typeof t.nav] || link.label}
                </Link>
              </motion.div>
            ))}
          </nav>

          {/* Social links */}
          <motion.div
            className="mt-16 flex gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { delay: 0.5 } }}
          >
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-text-secondary hover:text-primary transition-colors"
              >
                {social.label}
              </a>
            ))}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
