"use client";

import Link from "next/link";
import { useTranslation } from "@/hooks/useTranslation";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "Behance",
    href: "https://behance.net",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
        <path d="M6.938 4.503c.702 0 1.34.06 1.92.188.577.13 1.07.33 1.485.609.41.28.733.65.96 1.12.225.47.34 1.05.34 1.73 0 .74-.17 1.36-.507 1.86-.338.5-.837.9-1.502 1.22.906.26 1.576.72 2.022 1.37.448.66.665 1.45.665 2.36 0 .75-.13 1.39-.41 1.93-.28.55-.67 1-1.16 1.35-.48.348-1.05.6-1.67.767-.63.16-1.3.25-2.01.25H0V4.51h6.938v-.007zM6.545 10.16c.6 0 1.096-.16 1.486-.48.39-.32.59-.78.59-1.39 0-.34-.06-.63-.18-.87-.12-.24-.29-.44-.51-.58-.22-.15-.48-.25-.79-.31-.31-.06-.64-.1-1-.1H3.297v3.73h3.248zm.2 5.71c.39 0 .75-.05 1.08-.14.33-.09.61-.24.84-.44.24-.19.42-.44.55-.74.13-.3.19-.66.19-1.09 0-.87-.24-1.49-.72-1.86-.49-.37-1.13-.56-1.93-.56H3.297v4.82h3.448zM22.088 10.38H14.77v.047c0 .39.06.75.19 1.08.13.33.31.61.56.84.24.23.54.41.89.54.35.13.74.19 1.17.19.6 0 1.09-.14 1.49-.42.39-.28.66-.65.8-1.1h2.65c-.11.45-.3.86-.56 1.24-.27.38-.6.7-.99.97-.39.27-.83.48-1.32.63-.5.15-1.03.23-1.6.23-.78 0-1.48-.13-2.11-.39-.62-.27-1.15-.64-1.58-1.12-.43-.48-.76-1.06-.99-1.73-.23-.67-.35-1.41-.35-2.22 0-.77.12-1.49.35-2.16.23-.67.56-1.25 1-1.74.43-.49.96-.87 1.58-1.15.62-.28 1.32-.42 2.09-.42.84 0 1.57.16 2.19.49.62.33 1.13.77 1.53 1.32.4.55.69 1.18.87 1.9.18.71.24 1.47.18 2.26h.01zM19.49 8.82c-.06-.35-.17-.66-.35-.94-.17-.28-.4-.51-.69-.68-.28-.17-.63-.26-1.04-.26-.39 0-.73.07-1.01.22-.29.14-.53.33-.72.56-.19.23-.34.49-.44.77-.1.28-.17.56-.19.85h4.44zM14.414 4.5h5.29v1.43h-5.29V4.5z" />
      </svg>
    ),
  },
  {
    label: "Dribbble",
    href: "https://dribbble.com",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
        <path d="M12 24C5.385 24 0 18.615 0 12S5.385 0 12 0s12 5.385 12 12-5.385 12-12 12zm10.12-10.358c-.35-.11-3.17-.953-6.384-.438 1.34 3.684 1.887 6.684 1.992 7.308 2.3-1.555 3.936-4.02 4.395-6.87zm-6.115 7.808c-.153-.9-.75-4.032-2.19-7.77l-.066.02c-5.79 2.015-7.86 6.025-8.04 6.4 1.73 1.358 3.92 2.166 6.29 2.166 1.42 0 2.77-.29 4-.81zm-11.62-2.58c.232-.4 3.045-5.055 8.332-6.765.135-.045.27-.084.405-.12-.26-.585-.54-1.167-.832-1.74C7.17 11.775 2.206 11.71 1.756 11.7l-.004.312c0 2.633.998 5.037 2.634 6.855zm-2.42-8.955c.46.008 4.683.026 9.477-1.248-1.698-3.018-3.53-5.558-3.8-5.928-2.868 1.35-5.01 3.99-5.676 7.17zm7.56-7.872c.282.39 2.145 2.906 3.822 6 3.645-1.365 5.19-3.44 5.373-3.702-1.81-1.61-4.19-2.586-6.795-2.586-.825 0-1.63.105-2.4.288zm10.335 3.483c-.218.29-1.91 2.493-5.724 4.04.24.49.47.985.68 1.486.08.18.15.36.22.53 3.41-.43 6.8.26 7.14.33-.02-2.42-.88-4.64-2.31-6.38z" />
      </svg>
    ),
  },
];

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="relative mt-auto border-t border-border bg-surface/50">
      {/* Animated gradient border on top */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--primary), var(--accent), var(--primary), transparent)",
        }}
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Logo & tagline */}
          <div>
            <Link
              href="/"
              className="flex items-center gap-2 text-text-primary"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <span className="text-xs font-bold text-white font-display">
                  PA
                </span>
              </div>
              <span className="font-display font-semibold">Portfolio</span>
            </Link>
            <p className="mt-3 text-sm text-text-secondary max-w-xs">
              {t.footer.tagline}
            </p>
          </div>

          {/* CTA */}
          <div className="text-center">
            <p className="text-lg font-display font-semibold text-text-primary">
              {t.footer.ctaTitle}
            </p>
            <Link
              href="/contact"
              className="mt-3 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5
                         text-sm font-medium text-white hover:bg-primary-hover
                         transition-colors duration-200"
            >
              {t.footer.ctaButton}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {/* Social links */}
          <div className="flex gap-4 md:justify-end">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-lg
                           text-text-secondary hover:text-primary hover:bg-primary/10
                           transition-all duration-200"
                aria-label={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-text-secondary">
            © {new Date().getFullYear()} Portfolio Art. {t.footer.rights}
          </p>
          <p className="text-xs text-text-secondary">
            {t.footer.builtWith} 💜
          </p>
        </div>
      </div>
    </footer>
  );
}
