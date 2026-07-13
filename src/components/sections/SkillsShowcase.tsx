"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { skills } from "@/lib/data";
import FadeInOnScroll from "@/components/animations/FadeInOnScroll";
import { useTranslation } from "@/hooks/useTranslation";

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <div ref={ref} className="group">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-text-primary group-hover:text-primary transition-colors">
          {name}
        </span>
        <span className="text-xs text-text-secondary">{level}%</span>
      </div>
      <div className="h-2 w-full rounded-full bg-border overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{
            background: "linear-gradient(90deg, var(--primary), var(--accent))",
          }}
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : { width: 0 }}
          transition={{
            duration: 1,
            delay: delay,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
        />
      </div>
    </div>
  );
}

export default function SkillsShowcase() {
  const devSkills = skills.filter((s) => s.category === "development");
  const designSkills = skills.filter((s) => s.category === "design");
  const { t } = useTranslation();

  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeInOnScroll>
          <div className="text-center">
            <span className="text-sm font-medium text-primary uppercase tracking-widest">
              {t.skills.title}
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-display font-bold text-text-primary">
              {t.skills.subtitle}
            </h2>
          </div>
        </FadeInOnScroll>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Development */}
          <FadeInOnScroll direction="left">
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 border border-blue-500/20">
                  <svg className="w-5 h-5 text-blue-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="16 18 22 12 16 6" />
                    <polyline points="8 6 2 12 8 18" />
                  </svg>
                </div>
                <h3 className="text-xl font-display font-semibold text-text-primary">
                  {t.skills.development}
                </h3>
              </div>
              <div className="space-y-5">
                {devSkills.map((skill, i) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    delay={i * 0.1}
                  />
                ))}
              </div>
            </div>
          </FadeInOnScroll>

          {/* Design */}
          <FadeInOnScroll direction="right">
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/10 border border-purple-500/20">
                  <svg className="w-5 h-5 text-purple-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 19l7-7 3 3-7 7-3-3z" />
                    <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
                    <path d="M2 2l7.586 7.586" />
                    <circle cx="11" cy="11" r="2" />
                  </svg>
                </div>
                <h3 className="text-xl font-display font-semibold text-text-primary">
                  {t.skills.design}
                </h3>
              </div>
              <div className="space-y-5">
                {designSkills.map((skill, i) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    delay={i * 0.1}
                  />
                ))}
              </div>
            </div>
          </FadeInOnScroll>
        </div>
      </div>
    </section>
  );
}
