"use client";

import FadeInOnScroll from "@/components/animations/FadeInOnScroll";
import Button from "@/components/ui/Button";
import Image from "next/image";
import { useTranslation } from "@/hooks/useTranslation";

export default function AboutPreview() {
  const { t } = useTranslation();

  const stats = [
    { value: "5+", label: t.aboutPreview.stats.projects },
    { value: "3+", label: t.aboutPreview.stats.experience },
    { value: "2in1", label: t.aboutPreview.stats.skills },
  ];

  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Avatar/Illustration placeholder */}
          <FadeInOnScroll direction="left">
            <div className="relative">
              <div className="aspect-square max-w-md mx-auto rounded-[var(--radius-xl)] overflow-hidden relative border border-border">
                <Image
                  src="/Gallery/Profile.jpg"
                  alt="Profile Picture"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Floating decoration */}
              <div className="absolute -top-4 -right-4 w-20 h-20 rounded-xl bg-accent/20 border border-accent/30 flex items-center justify-center rotate-12">
                <span className="text-2xl">🎨</span>
              </div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center -rotate-12">
                <span className="text-xl">💻</span>
              </div>
            </div>
          </FadeInOnScroll>

          {/* Right: Text content */}
          <FadeInOnScroll direction="right">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <h2 className="text-3xl sm:text-4xl font-display font-bold text-text-primary">
                  {t.aboutPreview.title}
                </h2>
                <div className="h-px flex-1 bg-border" />
              </div>

              <div className="space-y-6 text-lg text-text-secondary leading-relaxed">
                <p>
                  <span className="font-display font-medium text-text-primary text-xl">
                    {t.aboutPreview.greeting} <span className="text-primary">{t.aboutPreview.name}</span>.
                  </span>
                  <br />
                  {t.aboutPreview.role}
                </p>
                <p>
                  {t.aboutPreview.description}
                </p>
              </div>

              {/* Stats */}
              <div className="mt-8 grid grid-cols-3 gap-4">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="text-center p-4 rounded-xl bg-surface border border-border"
                  >
                    <div className="text-2xl font-display font-bold text-primary">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-xs text-text-secondary">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Button
                  href="/about"
                  variant="secondary"
                  icon={
                    <svg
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
                  }
                >
                  {t.aboutPreview.moreAboutMe}
                </Button>
              </div>
            </div>
          </FadeInOnScroll>
        </div>
      </div>
    </section>
  );
}

