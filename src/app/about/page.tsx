"use client";

import { motion } from "framer-motion";
import { timeline, skills } from "@/lib/data";
import FadeInOnScroll from "@/components/animations/FadeInOnScroll";
import Button from "@/components/ui/Button";
import Image from "next/image";
import { useTranslation } from "@/hooks/useTranslation";

const valuesIcons = [
  "✨",
  "🤝",
  "📚",
];

export default function AboutPage() {
  const devSkills = skills.filter((s) => s.category === "development");
  const designSkills = skills.filter((s) => s.category === "design");
  const otherSkills = skills.filter((s) => s.category === "other");
  const { t, language } = useTranslation();

  return (
    <div className="pt-24">
      {/* Hero mini */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <FadeInOnScroll>
            <div className="w-28 h-28 mx-auto rounded-full relative overflow-hidden mb-6 border-2 border-border shadow-lg">
              <Image
                src="/Gallery/Profile.jpg"
                alt="Profile Picture"
                fill
                className="object-cover"
              />
            </div>
            <h1 className="text-4xl sm:text-5xl font-display font-bold text-text-primary">
              {t.about.title}
            </h1>
            <p className="mt-4 text-xl text-text-secondary max-w-2xl mx-auto">
              {t.about.subtitle}
            </p>
          </FadeInOnScroll>
        </div>
      </section>

      {/* Bio section */}
      <section className="py-16 bg-surface/50">
        <div className="mx-auto max-w-3xl px-6">
          <FadeInOnScroll>
            <div className="prose prose-lg max-w-none">
              <p className="text-text-secondary leading-relaxed text-lg">
                {t.about.bio1}
              </p>
              <p className="text-text-secondary leading-relaxed text-lg mt-4">
                {t.about.bio2}
              </p>
            </div>
          </FadeInOnScroll>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24">
        <div className="mx-auto max-w-4xl px-6">
          <FadeInOnScroll>
            <div className="text-center mb-16">
              <span className="text-sm font-medium text-primary uppercase tracking-widest">
                {t.about.journey}
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-display font-bold text-text-primary">
                {t.about.timelineTitle}
              </h2>
            </div>
          </FadeInOnScroll>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2 hidden md:block" />
            <div className="absolute left-6 top-0 bottom-0 w-px bg-border md:hidden" />

            <div className="space-y-12">
              {timeline.map((item, i) => (
                <FadeInOnScroll
                  key={item.year}
                  direction={i % 2 === 0 ? "left" : "right"}
                  delay={i * 0.1}
                >
                  <div
                    className={`relative flex items-start gap-6 md:gap-0 ${
                      i % 2 === 0
                        ? "md:flex-row"
                        : "md:flex-row-reverse"
                    }`}
                  >
                    {/* Content */}
                    <div
                      className={`flex-1 ${
                        i % 2 === 0
                          ? "md:pr-12 md:text-right"
                          : "md:pl-12 md:text-left"
                      }`}
                    >
                      <div className="bg-surface rounded-xl border border-border p-6">
                        <span className="text-sm font-medium text-primary">
                          {item.year}
                        </span>
                        <h3 className="mt-1 text-lg font-display font-semibold text-text-primary">
                          {language === "id" && item.title_id ? item.title_id : item.title}
                        </h3>
                        <p className="mt-2 text-sm text-text-secondary">
                          {language === "id" && item.description_id ? item.description_id : item.description}
                        </p>
                      </div>
                    </div>

                    {/* Dot */}
                    <div className="absolute left-6 md:left-1/2 -translate-x-1/2 flex-shrink-0">
                      <div
                        className={`w-4 h-4 rounded-full border-2 border-primary ${
                          item.type === "education"
                            ? "bg-primary"
                            : item.type === "career"
                            ? "bg-accent"
                            : "bg-purple-500"
                        }`}
                      />
                    </div>

                    {/* Spacer for opposite side */}
                    <div className="hidden md:block flex-1" />
                  </div>
                </FadeInOnScroll>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack Grid */}
      <section className="py-24 bg-surface/50">
        <div className="mx-auto max-w-5xl px-6">
          <FadeInOnScroll>
            <div className="text-center mb-16">
              <span className="text-sm font-medium text-primary uppercase tracking-widest">
                {t.about.techStack}
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-display font-bold text-text-primary">
                {t.about.techStackTitle}
              </h2>
            </div>
          </FadeInOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Dev skills */}
            <FadeInOnScroll direction="left">
              <div className="bg-surface rounded-xl border border-border p-6 h-full">
                <h3 className="text-lg font-display font-semibold text-text-primary mb-4 flex items-center gap-2">
                  <span className="text-xl">💻</span> {t.about.dev}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {devSkills.map((skill) => (
                    <motion.span
                      key={skill.name}
                      className="px-3 py-1.5 text-sm rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20"
                      whileHover={{ scale: 1.05 }}
                    >
                      {skill.name}
                    </motion.span>
                  ))}
                </div>
              </div>
            </FadeInOnScroll>

            {/* Design skills */}
            <FadeInOnScroll direction="right">
              <div className="bg-surface rounded-xl border border-border p-6 h-full">
                <h3 className="text-lg font-display font-semibold text-text-primary mb-4 flex items-center gap-2">
                  <span className="text-xl">🎨</span> {t.about.design}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {designSkills.map((skill) => (
                    <motion.span
                      key={skill.name}
                      className="px-3 py-1.5 text-sm rounded-lg bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20"
                      whileHover={{ scale: 1.05 }}
                    >
                      {skill.name}
                    </motion.span>
                  ))}
                </div>
              </div>
            </FadeInOnScroll>

            {/* Other skills */}
            <FadeInOnScroll direction="up" delay={0.2}>
              <div className="bg-surface rounded-xl border border-border p-6 h-full">
                <h3 className="text-lg font-display font-semibold text-text-primary mb-4 flex items-center gap-2">
                  <span className="text-xl">⚙️</span> {t.about.other}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {otherSkills.map((skill) => (
                    <motion.span
                      key={skill.name}
                      className="px-3 py-1.5 text-sm rounded-lg bg-green-500/10 text-green-600 dark:text-green-400 border border-green-500/20"
                      whileHover={{ scale: 1.05 }}
                    >
                      {skill.name}
                    </motion.span>
                  ))}
                </div>
              </div>
            </FadeInOnScroll>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24">
        <div className="mx-auto max-w-5xl px-6">
          <FadeInOnScroll>
            <div className="text-center mb-16">
              <span className="text-sm font-medium text-primary uppercase tracking-widest">
                {t.about.philosophy}
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-display font-bold text-text-primary">
                {t.about.philosophyTitle}
              </h2>
            </div>
          </FadeInOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.about.values?.map((value, i) => (
              <FadeInOnScroll key={value.title} delay={i * 0.15}>
                <div className="text-center p-8 rounded-xl bg-surface border border-border hover:border-primary/30 transition-colors">
                  <span className="text-4xl">{valuesIcons[i]}</span>
                  <h3 className="mt-4 text-lg font-display font-semibold text-text-primary">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </FadeInOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Download CV CTA */}
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <FadeInOnScroll>
            <Button
              variant="primary"
              size="lg"
              href="/File/CV-Fristian Adi Pratama.pdf"
              icon={
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
                </svg>
              }
            >
              {t.about.downloadCv}
            </Button>
          </FadeInOnScroll>
        </div>
      </section>
    </div>
  );
}
