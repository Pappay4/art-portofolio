"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getProjectBySlug } from "@/lib/data";
import { motion } from "framer-motion";
import { easing, duration, stagger } from "@/lib/motionConfig";
import { useTranslation } from "@/hooks/useTranslation";

import ProjectSplash from "@/components/project-minimal/ProjectSplash";
import ProjectSidebar from "@/components/project-minimal/ProjectSidebar";
import ProjectMobileNav from "@/components/project-minimal/ProjectMobileNav";
import MinimalGallery from "@/components/project-minimal/MinimalGallery";
import Button from "@/components/ui/Button";

export default function MinimalProjectDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const project = getProjectBySlug(slug);
  const [mounted, setMounted] = useState(false);
  const [showSplash, setShowSplash] = useState(false);
  const { t, language } = useTranslation();

  useEffect(() => {
    setMounted(true);
    // Smooth scroll setup
    document.documentElement.style.scrollBehavior = "smooth";
    
    // Check session storage for splash screen
    const splashSeen = sessionStorage.getItem(`splash_seen_${slug}`);
    if (!splashSeen) {
      setShowSplash(true);
      sessionStorage.setItem(`splash_seen_${slug}`, "true");
    }

    return () => {
       document.documentElement.style.scrollBehavior = "";
    };
  }, [slug]);

  if (!project) {
    return (
      <div className="pt-24 min-h-screen flex items-center justify-center bg-[var(--mono-bg)] z-[999] relative">
        <div className="text-center">
          <h1 className="text-4xl font-display font-bold text-[var(--mono-text-on)]">{t.projectMinimal.notFound}</h1>
          <p className="mt-2 text-[var(--mono-text)]">{t.projectMinimal.notFoundDesc}</p>
          <Button href="/portfolio" variant="outline" className="mt-6">
            {t.projectMinimal.backToPortfolio}
          </Button>
        </div>
      </div>
    );
  }

  // Gather real images from project data
  const realImages = project.images
    ? project.images.map((src) => ({ src, alt: project.title }))
    : [];

  const mockupImages = project.designDetails?.mockups
    ? project.designDetails.mockups.map((src) => ({ src, alt: `${project.title} Mockup` }))
    : [];

  const galleryItems = [
    { src: "/illustrations/Ark.jpg", alt: "Ark" },
    { src: "/illustrations/Dolpin.png", alt: "Dolpin" },
    { src: "/illustrations/DressSurt.png", alt: "DressSurt" },
    { src: "/illustrations/Original.png", alt: "Original" },
    { src: "/illustrations/Reze.png", alt: "Reze" },
    { src: "/illustrations/Servan.png", alt: "Servan" },
    { src: "/illustrations/Terno.jpeg", alt: "Terno" },
    { src: "/illustrations/Vale.png", alt: "Vale" },
    { src: "/illustrations/Xavia.jpeg", alt: "Xavia" },
    { src: "/illustrations/Zeta.png", alt: "Zeta" },
    { src: "/illustrations/blucherry.png", alt: "blucherry" },
    { src: "/illustrations/der.png", alt: "der" },
    { src: "/illustrations/one.jpeg", alt: "one" },
    { src: "/illustrations/pixai-1910778917373524482-2.png", alt: "pixai" },
    { src: "/illustrations/surti.png", alt: "surti" }
  ];

  return (
    <div 
      className="fixed inset-0 z-[800] bg-[var(--mono-bg)] overflow-y-auto overflow-x-hidden text-[var(--mono-text)] antialiased font-sans"
      style={{ overscrollBehavior: "none" }}
    >
      {/* 
        This wrapper is absolutely positioned to cover the global layout (Navbar/Footer).
        The z-[800] ensures it sits above the global Navbar.
      */}

      {showSplash && <ProjectSplash />}
      <ProjectSidebar />
      <ProjectMobileNav />

      {/* Main Content Area */}
      <main className="min-h-screen relative z-[810] pt-[80px] sm:pt-0">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: showSplash ? 4.5 : 0.2, duration: duration.normal, ease: easing.expo }}
          className="sm:ml-[210px] px-5 sm:px-[50px] pt-5 sm:pt-[50px] mb-8"
        >
          <h2 className="text-2xl font-display font-bold text-[var(--mono-text-on)] uppercase tracking-widest">
            {language === "id" && project.title_id ? project.title_id : project.title}
          </h2>
          <p className="mt-2 text-sm max-w-2xl leading-relaxed text-[var(--mono-text-muted)]">
            {language === "id" && project.description_id ? project.description_id : project.description}
          </p>
        </motion.div>

        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ delay: showSplash ? 4.7 : 0.4, duration: duration.slow, ease: easing.expo }}
        >
          <MinimalGallery items={galleryItems} />
        </motion.div>

        {/* Footer for the minimal layout */}
        <motion.footer 
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ delay: showSplash ? 5.2 : 0.8, duration: duration.normal, ease: easing.expo }}
           className="sm:ml-[210px] px-5 sm:px-[50px] py-10 border-t border-[var(--mono-border)] flex justify-between items-center text-[10px] uppercase tracking-widest font-medium text-[var(--mono-text-muted)]"
        >
          <span>&copy; {new Date().getFullYear()} UNOLEP</span>
          <a href="/portfolio" className="hover:text-[var(--mono-text-on)] transition-colors">
            {t.projectMinimal.backToMainPortfolio}
          </a>
        </motion.footer>
      </main>
    </div>
  );
}

