"use client";

import { motion } from "framer-motion";
import { experiments } from "@/lib/data";
import Badge from "@/components/ui/Badge";
import FadeInOnScroll from "@/components/animations/FadeInOnScroll";
import { useTranslation } from "@/hooks/useTranslation";

const categoryColors: Record<string, string> = {
  "css-art": "bg-pink-500/10 text-pink-600 dark:text-pink-400 border-pink-500/20",
  "micro-interaction": "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20",
  webgl: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
  "mini-game": "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20",
};

const categoryEmojis: Record<string, string> = {
  "css-art": "🎨",
  "micro-interaction": "✨",
  webgl: "🌐",
  "mini-game": "🎮",
};

export default function PlaygroundPage() {
  const { t, language } = useTranslation();

  return (
    <div className="pt-24">
      {/* Header */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <FadeInOnScroll>
            <span className="text-sm font-medium text-primary uppercase tracking-widest">
              {t.playground.sectionLabel}
            </span>
            <h1 className="mt-3 text-4xl sm:text-5xl font-display font-bold text-text-primary">
              {t.playground.title}
            </h1>
            <p className="mt-4 text-lg text-text-secondary max-w-2xl mx-auto">
              {t.playground.subtitle}
            </p>
          </FadeInOnScroll>
        </div>
      </section>

      {/* Experiments Grid */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {experiments.map((experiment, i) => (
            <FadeInOnScroll key={experiment.slug} delay={i * 0.1}>
              <motion.div
                className="group relative bg-surface rounded-[var(--radius-md)] border border-border overflow-hidden"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
              >
                {/* Preview area */}
                <div className="relative aspect-video bg-gradient-to-br from-primary/5 to-accent/5 flex items-center justify-center">
                  <span className="text-6xl opacity-30 group-hover:scale-110 group-hover:opacity-50 transition-all duration-500">
                    {categoryEmojis[experiment.category]}
                  </span>
                </div>

                {/* Info */}
                <div className="p-5">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 text-xs font-medium rounded-full border ${categoryColors[experiment.category]}`}
                  >
                    {t.playground.categories[experiment.category] || experiment.category}
                  </span>
                  <h3 className="mt-3 text-lg font-display font-semibold text-text-primary group-hover:text-primary transition-colors">
                    {language === "id" && experiment.title_id ? experiment.title_id : experiment.title}
                  </h3>
                  <p className="mt-1 text-sm text-text-secondary">
                    {language === "id" && experiment.description_id ? experiment.description_id : experiment.description}
                  </p>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white font-medium flex items-center gap-2">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                      <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                    {t.playground.tryIt}
                  </span>
                </div>
              </motion.div>
            </FadeInOnScroll>
          ))}
        </div>
      </div>
    </div>
  );
}
