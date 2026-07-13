"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { easing, duration } from "@/lib/motionConfig";

interface GalleryLightboxProps {
  items: { src: string; alt: string }[];
  activeIndex: number;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export default function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: GalleryLightboxProps) {
  const [direction, setDirection] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartY = useRef(0);
  const touchStartX = useRef(0);
  const isTransitioning = useRef(false);
  const wheelAccumulator = useRef(0);
  const wheelTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [hasInteracted, setHasInteracted] = useState(false);

  const goTo = useCallback(
    (newIndex: number, dir: number) => {
      if (isTransitioning.current) return;
      if (newIndex < 0 || newIndex >= items.length) return;
      isTransitioning.current = true;
      setHasInteracted(true);
      setDirection(dir);
      onChangeIndex(newIndex);
      setTimeout(() => {
        isTransitioning.current = false;
      }, 700);
    },
    [items.length, onChangeIndex]
  );

  const goNext = useCallback(() => {
    if (activeIndex < items.length - 1) goTo(activeIndex + 1, 1);
  }, [activeIndex, items.length, goTo]);

  const goPrev = useCallback(() => {
    if (activeIndex > 0) goTo(activeIndex - 1, -1);
  }, [activeIndex, goTo]);

  // Keyboard
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, goNext, goPrev]);

  // Wheel
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      wheelAccumulator.current += e.deltaY;
      if (wheelTimeout.current) clearTimeout(wheelTimeout.current);
      wheelTimeout.current = setTimeout(() => {
        wheelAccumulator.current = 0;
      }, 150);
      const threshold = 60;
      if (wheelAccumulator.current > threshold) {
        wheelAccumulator.current = 0;
        goNext();
      } else if (wheelAccumulator.current < -threshold) {
        wheelAccumulator.current = 0;
        goPrev();
      }
    };
    const container = containerRef.current;
    if (container) container.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      if (container) container.removeEventListener("wheel", handleWheel);
    };
  }, [goNext, goPrev]);

  // Touch
  useEffect(() => {
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY.current = e.touches[0].clientY;
      touchStartX.current = e.touches[0].clientX;
    };
    const handleTouchEnd = (e: TouchEvent) => {
      const dy = touchStartY.current - e.changedTouches[0].clientY;
      const dx = touchStartX.current - e.changedTouches[0].clientX;
      if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 50) {
        if (dy > 0) goNext(); else goPrev();
      } else if (Math.abs(dx) > 50) {
        if (dx > 0) goNext(); else goPrev();
      }
    };
    const container = containerRef.current;
    if (container) {
      container.addEventListener("touchstart", handleTouchStart, { passive: true });
      container.addEventListener("touchend", handleTouchEnd, { passive: true });
    }
    return () => {
      if (container) {
        container.removeEventListener("touchstart", handleTouchStart);
        container.removeEventListener("touchend", handleTouchEnd);
      }
    };
  }, [goNext, goPrev]);

  // Lock scroll
  useEffect(() => {
    const orig = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = orig;
    };
  }, []);

  // Cinematic slide variants
  const slideVariants = {
    enter: (dir: number) => ({
      y: dir > 0 ? "100%" : "-100%",
      opacity: 0,
      scale: 0.85,
      filter: "blur(12px)",
    }),
    center: {
      y: "0%",
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
    },
    exit: (dir: number) => ({
      y: dir > 0 ? "-60%" : "60%",
      opacity: 0,
      scale: 0.85,
      filter: "blur(8px)",
    }),
  };

  const springTransition = {
    duration: duration.cinematic,
    ease: easing.expo,
  };

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: duration.slow, ease: easing.expo }}
      className="fixed inset-0 z-[950] select-none"
      style={{ touchAction: "none" }}
    >
      {/* Backdrop — deep black with subtle grain */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: duration.normal }}
        className="absolute inset-0 bg-[#0a0a0a]"
        onClick={onClose}
      />

      {/* Ambient glow behind image */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-[951]">
        <div className="w-[60vw] h-[60vh] rounded-full bg-white/[0.03] blur-[140px]" />
      </div>

      {/* Top bar — close + counter */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ delay: 0.2, duration: duration.slow, ease: easing.expo }}
        className="absolute top-0 left-0 right-0 z-[960] flex items-center justify-between px-6 sm:px-10 py-6 sm:py-8"
      >
        {/* Counter */}
        <div className="flex items-baseline gap-1 font-mono">
          <motion.span
            key={activeIndex}
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: duration.normal }}
            className="text-white/90 text-sm tabular-nums"
          >
            {String(activeIndex + 1).padStart(2, "0")}
          </motion.span>
          <span className="text-white/20 text-xs mx-1">—</span>
          <span className="text-white/30 text-xs tabular-nums">
            {String(items.length).padStart(2, "0")}
          </span>
        </div>

        {/* Title */}
        <AnimatePresence mode="wait">
          <motion.span
            key={activeIndex}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: duration.normal }}
            className="text-white/40 text-[10px] tracking-[0.3em] uppercase font-medium hidden sm:block"
          >
            {items[activeIndex]?.alt}
          </motion.span>
        </AnimatePresence>

        {/* Close */}
        <button
          onClick={onClose}
          className="relative w-9 h-9 flex items-center justify-center rounded-full text-white/40 hover:text-white hover:bg-white/10 transition-all duration-300 cursor-pointer"
          aria-label="Close"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M2 2L14 14M14 2L2 14" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        </button>
      </motion.div>

      {/* Scroll / navigation hint — appears then fades */}
      <AnimatePresence>
        {!hasInteracted && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 1.2, duration: duration.slow }}
            className="absolute bottom-20 sm:bottom-14 left-1/2 -translate-x-1/2 z-[960] flex flex-col items-center gap-2"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="text-white/25"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M10 4L10 16M10 16L5 11M10 16L15 11" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </motion.div>
            <span className="text-white/20 text-[9px] tracking-[0.4em] uppercase font-medium">
              Scroll to navigate
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Side navigation — desktop only */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4, duration: duration.normal }}
        className="hidden sm:flex absolute left-8 top-1/2 -translate-y-1/2 z-[960] flex-col gap-2"
      >
        <button
          onClick={goPrev}
          disabled={activeIndex === 0}
          className="w-9 h-9 rounded-full border border-white/10 hover:border-white/30 hover:bg-white/5 disabled:opacity-15 flex items-center justify-center text-white/50 hover:text-white transition-all duration-300 cursor-pointer disabled:cursor-default"
          aria-label="Previous"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M6 10L6 2M6 2L2 6M6 2L10 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button
          onClick={goNext}
          disabled={activeIndex === items.length - 1}
          className="w-9 h-9 rounded-full border border-white/10 hover:border-white/30 hover:bg-white/5 disabled:opacity-15 flex items-center justify-center text-white/50 hover:text-white transition-all duration-300 cursor-pointer disabled:cursor-default"
          aria-label="Next"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M6 2L6 10M6 10L2 6M6 10L10 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </motion.div>

      {/* Vertical progress track — right side, desktop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: duration.normal }}
        className="hidden sm:block absolute right-8 top-1/2 -translate-y-1/2 z-[960] w-[2px] h-[120px] bg-white/[0.06] rounded-full overflow-hidden"
      >
        <motion.div
          className="w-full bg-white/30 rounded-full"
          initial={false}
          animate={{
            height: `${((activeIndex + 1) / items.length) * 100}%`,
          }}
          transition={{ duration: duration.normal, ease: easing.expo }}
        />
      </motion.div>

      {/* === Main image stage === */}
      <div className="absolute inset-0 flex items-center justify-center z-[955] px-6 sm:px-20 py-20 sm:py-16">
        <AnimatePresence mode="popLayout" custom={direction} initial={false}>
          <motion.div
            key={activeIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={springTransition}
            className="absolute inset-0 flex items-center justify-center px-6 sm:px-20 py-20 sm:py-16"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Image with subtle Ken Burns */}
            <motion.div
              className="relative overflow-hidden rounded-[2px] shadow-2xl shadow-black/50"
              initial={{ scale: 1 }}
              animate={{ scale: [1, 1.015] }}
              transition={{
                duration: 20,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "linear",
              }}
            >
              <Image
                src={items[activeIndex].src}
                alt={items[activeIndex].alt}
                width={1920}
                height={1920}
                className="w-auto h-auto max-w-[88vw] max-h-[78vh] sm:max-w-[72vw] sm:max-h-[82vh] object-contain"
                priority
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom progress bar */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-white/[0.04] z-[960]">
        <motion.div
          className="h-full bg-gradient-to-r from-white/20 to-white/40"
          initial={false}
          animate={{ width: `${((activeIndex + 1) / items.length) * 100}%` }}
          transition={{ duration: duration.normal, ease: easing.expo }}
        />
      </div>

      {/* Mobile title bar — bottom */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: duration.normal }}
        className="sm:hidden absolute bottom-6 left-6 right-6 z-[960] flex items-center justify-between"
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={activeIndex}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            transition={{ duration: 0.3 }}
            className="text-white/50 text-[10px] tracking-[0.2em] uppercase font-medium"
          >
            {items[activeIndex]?.alt}
          </motion.span>
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
