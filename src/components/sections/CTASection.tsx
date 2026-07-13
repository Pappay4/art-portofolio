"use client";

import Button from "@/components/ui/Button";
import FadeInOnScroll from "@/components/animations/FadeInOnScroll";
import { useTranslation } from "@/hooks/useTranslation";

export default function CTASection() {
  const { t } = useTranslation();

  return (
    <section className="py-24 sm:py-32 relative overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-purple-500/5 to-accent/10" />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 50%, var(--primary) 0%, transparent 50%), radial-gradient(circle at 80% 50%, var(--accent) 0%, transparent 50%)",
        }}
      />

      {/* Floating decorative elements */}
      <div className="absolute top-10 left-10 w-24 h-24 rounded-full bg-primary/10 blur-2xl" />
      <div className="absolute bottom-10 right-10 w-32 h-32 rounded-full bg-accent/10 blur-2xl" />

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <FadeInOnScroll>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-text-primary leading-tight">
            {t.cta.title}
            <br />
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              {t.cta.subtitle}
            </span>
          </h2>
        </FadeInOnScroll>

        <FadeInOnScroll delay={0.2}>
          <p className="mt-6 text-lg text-text-secondary max-w-2xl mx-auto">
            {t.cta.description}
          </p>
        </FadeInOnScroll>

        <FadeInOnScroll delay={0.4}>
          <div className="mt-10">
            <Button
              href="/contact"
              size="lg"
              icon={
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              }
            >
              {t.cta.button}
            </Button>
          </div>
        </FadeInOnScroll>
      </div>
    </section>
  );
}
