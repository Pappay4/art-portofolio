"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "@/lib/data";
import Badge from "@/components/ui/Badge";
import FadeInOnScroll from "@/components/animations/FadeInOnScroll";
import type { Project } from "@/types";
import { useTranslation } from "@/hooks/useTranslation";

type FilterCategory = "all" | Project["category"];

const filters: { label: string; value: FilterCategory }[] = [
  { label: "All", value: "all" },
  { label: "Full Stack", value: "fullstack" },
  { label: "Graphic Design", value: "design" },
  { label: "Illustrations", value: "illustration" },
];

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

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("all");
  const { t, language } = useTranslation();

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <div className="pt-24">
      {/* Header */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <FadeInOnScroll>
            <span className="text-sm font-medium text-primary uppercase tracking-widest">
              {t.portfolio.sectionLabel}
            </span>
            <h1 className="mt-3 text-4xl sm:text-5xl font-display font-bold text-text-primary">
              {t.portfolio.title}
            </h1>
            <p className="mt-4 text-lg text-text-secondary max-w-2xl mx-auto">
              {t.portfolio.subtitle}
            </p>
          </FadeInOnScroll>
        </div>
      </section>

      {/* Filter Tabs */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeInOnScroll>
          <div className="flex items-center justify-center gap-2 flex-wrap">
            {filters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={`relative px-5 py-2 text-sm font-medium rounded-full transition-colors duration-200 ${
                  activeFilter === filter.value
                     ? "text-white"
                     : "text-text-secondary hover:text-text-primary"
                }`}
              >
                {activeFilter === filter.value && (
                  <motion.div
                    className="absolute inset-0 bg-primary rounded-full"
                    layoutId="filter-pill"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 30,
                    }}
                  />
                )}
                <span className="relative z-10">
                  {filter.value === "all" ? t.portfolio.all : t.portfolio[filter.value] || filter.label}
                </span>
              </button>
            ))}
          </div>
        </FadeInOnScroll>
      </div>

      {/* Project Grid */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          layout
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <Link href={`/portfolio/${project.slug}`}>
                  <motion.div
                    className="group relative bg-surface rounded-[var(--radius-md)] border border-border overflow-hidden"
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  >
                    {/* Thumbnail */}
                    <div className="relative aspect-[4/3] bg-gradient-to-br from-primary/10 via-purple-500/5 to-accent/10 overflow-hidden">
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
                          <span className="text-sm font-medium">
                            {t.featured.viewProject}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Info */}
                    <div className="p-5">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge
                          variant={categoryBadgeVariant[project.category]}
                        >
                          {t.portfolio[project.category] || categoryLabel[project.category]}
                        </Badge>
                        {project.featured && (
                          <Badge variant="default">{t.portfolio.featuredBadge}</Badge>
                        )}
                      </div>
                      <h3 className="text-lg font-display font-semibold text-text-primary group-hover:text-primary transition-colors">
                        {language === "id" && project.title_id ? project.title_id : project.title}
                      </h3>
                      <p className="mt-1 text-sm text-text-secondary line-clamp-2">
                        {language === "id" && project.shortDescription_id ? project.shortDescription_id : project.shortDescription}
                      </p>
                      {project.techStack.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1">
                          {project.techStack.slice(0, 3).map((tech) => (
                            <span
                              key={tech}
                              className="text-xs px-2 py-0.5 rounded-md bg-border/50 text-text-secondary"
                            >
                              {tech}
                            </span>
                          ))}
                          {project.techStack.length > 3 && (
                            <span className="text-xs px-2 py-0.5 rounded-md bg-border/50 text-text-secondary">
                              +{project.techStack.length - 3}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}

