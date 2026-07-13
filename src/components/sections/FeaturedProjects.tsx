"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { getFeaturedProjects } from "@/lib/data";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import FadeInOnScroll from "@/components/animations/FadeInOnScroll";
import { useTranslation } from "@/hooks/useTranslation";

const categoryBadgeVariant: Record<string, "dev" | "design" | "illustration"> = {
  fullstack: "dev",
  design: "design",
  illustration: "illustration",
};

const categoryLabel: Record<string, string> = {
  fullstack: "Full Stack",
  design: "Design",
  illustration: "Illustration",
};

export default function FeaturedProjects() {
  const featured = getFeaturedProjects();
  const { t, language } = useTranslation();

  return (
    <section className="py-24 sm:py-32 bg-surface/50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeInOnScroll>
          <div className="text-center">
            <span className="text-sm font-medium text-primary uppercase tracking-widest">
              {t.featured.sectionLabel}
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-display font-bold text-text-primary">
              {t.featured.title}
            </h2>
            <p className="mt-4 text-text-secondary max-w-xl mx-auto">
              {t.featured.subtitle}
            </p>
          </div>
        </FadeInOnScroll>

        {/* Project grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((project, i) => (
            <FadeInOnScroll key={project.slug} delay={i * 0.15}>
              <Link href={`/portfolio/${project.slug}`}>
                <motion.div
                  className="group relative bg-surface rounded-[var(--radius-md)] border border-border overflow-hidden"
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  {/* Thumbnail */}
                  <div className="relative aspect-[4/3] bg-gradient-to-br from-primary/10 via-purple-500/5 to-accent/10 overflow-hidden">
                    {/* Placeholder illustration */}
                    <div className="absolute inset-0 flex items-center justify-center text-6xl opacity-30 group-hover:scale-110 transition-transform duration-500">
                      {project.category === "fullstack" && "🖥️"}
                      {project.category === "design" && "🎨"}
                      {project.category === "illustration" && "🖌️"}
                    </div>

                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="text-center text-white">
                        <svg
                          className="w-8 h-8 mx-auto mb-2"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={1.5}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                          />
                        </svg>
                        <span className="text-sm font-medium">{t.featured.viewProject}</span>
                      </div>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant={categoryBadgeVariant[project.category]}>
                        {t.portfolio[project.category] || categoryLabel[project.category]}
                      </Badge>
                    </div>
                    <h3 className="text-lg font-display font-semibold text-text-primary group-hover:text-primary transition-colors">
                      {language === "id" && project.title_id ? project.title_id : project.title}
                    </h3>
                    <p className="mt-1 text-sm text-text-secondary line-clamp-2">
                      {language === "id" && project.shortDescription_id ? project.shortDescription_id : project.shortDescription}
                    </p>
                  </div>
                </motion.div>
              </Link>
            </FadeInOnScroll>
          ))}
        </div>

        {/* CTA */}
        <FadeInOnScroll>
          <div className="mt-12 text-center">
            <Button
              href="/portfolio"
              variant="outline"
              icon={
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 12h14M12 5l7 7-7 7"
                  />
                </svg>
              }
            >
              {t.featured.viewAll}
            </Button>
          </div>
        </FadeInOnScroll>
      </div>
    </section>
  );
}

