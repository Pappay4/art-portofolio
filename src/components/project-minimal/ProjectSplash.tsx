"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { easing, duration } from "@/lib/motionConfig";
import { useTranslation } from "@/hooks/useTranslation";

export default function ProjectSplash() {
  const [isVisible, setIsVisible] = useState(true);
  const { t } = useTranslation();

  useEffect(() => {
    // Hide splash after 4.5 seconds
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 4500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="splash"
          initial={{ opacity: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, filter: "blur(20px)" }}
          transition={{ duration: duration.slow, ease: easing.expo }}
          className="fixed inset-0 z-[1000] bg-[var(--mono-bg)] flex items-center justify-center overflow-hidden"
        >
          {/* Phase 1: Logo/Sign Animation (0-2s) */}
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ delay: 2, duration: duration.normal }}
            className="absolute z-10 flex flex-col items-center"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, filter: "blur(10px)" }}
              animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: duration.cinematic, ease: easing.expo }}
              className="text-6xl md:text-8xl font-display font-bold tracking-tighter text-[var(--mono-text-on)]"
            >
              {t.projectMinimal.splashTitle}
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: duration.slow, ease: easing.smooth }}
              className="mt-4 text-[var(--mono-text-muted)] tracking-[0.3em] text-sm font-medium uppercase"
            >
              {t.projectMinimal.splashSubtitle}
            </motion.div>
          </motion.div>

          {/* Phase 2: "Illustration" Flash (2s-4s) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.2, duration: duration.slow, ease: easing.smooth }}
            className="absolute z-0 inset-0 bg-[#000] flex items-center justify-center"
          >
            {/* Placeholder for video splash-desktop.mp4 */}
            <motion.div 
              initial={{ scale: 1.1 }}
               animate={{ scale: 1 }}
              transition={{ delay: 2.2, duration: 2.5, ease: "easeOut" }}
              className="text-white text-5xl md:text-7xl font-display font-light opacity-20 tracking-widest"
            >
              {t.projectMinimal.splashPhase2}
            </motion.div>
          </motion.div>
          
          {/* Progress Indicator */}
          <motion.div 
            className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[200px] h-[1px] bg-black/10 overflow-hidden"
          >
             <motion.div 
               initial={{ x: "-100%" }}
               animate={{ x: "100%" }}
               transition={{ duration: 4.5, ease: "linear" }}
               className="w-full h-full bg-black/50"
             />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

