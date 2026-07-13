"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useInView } from "framer-motion";
import GalleryLightbox from "./GalleryLightbox";
import { easing, duration, stagger } from "@/lib/motionConfig";

interface MinimalGalleryProps {
  items: { src: string; alt: string }[];
}

function GalleryItem({
  item,
  index,
  onSelect,
}: {
  item: { src: string; alt: string };
  index: number;
  onSelect: (index: number) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  // Vary aspect ratio slightly for masonry feel
  const aspectRatios = ["aspect-[3/4]", "aspect-[4/5]", "aspect-[3/4.2]"];
  const ratioClass = aspectRatios[index % aspectRatios.length];

  return (
    <motion.div
      ref={ref}
      className={`relative overflow-hidden group cursor-pointer bg-[var(--mono-surface)] ${ratioClass}`}
      style={{
        opacity: isInView ? 1 : 0,
        transform: isInView ? "translateY(0)" : "translateY(40px)",
        transition: `opacity ${duration.cinematic}s ${easing.expo} ${(index % 3) * stagger.slow}s, transform ${duration.cinematic}s ${easing.expo} ${(index % 3) * stagger.slow}s`,
      }}
      onClick={() => onSelect(index)}
    >
      {/* Image wrapper with hover zoom */}
      <div className="absolute inset-0 transition-transform duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] origin-center">
        <Image
          src={item.src}
          alt={item.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw"
          className="object-cover"
          loading={index < 6 ? "eager" : "lazy"}
          decoding="async"
        />
      </div>

      {/* Cinematic gradient overlay — always visible, darkens on hover */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)]" />

      {/* Thin top line accent */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-white/0 group-hover:bg-white/40 transition-colors duration-[600ms] scale-x-0 group-hover:scale-x-100 origin-left" />

      {/* Info overlay — slides up on hover */}
      <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)]">
        <span className="text-white text-[11px] tracking-[0.25em] uppercase font-semibold leading-none">
          {item.alt}
        </span>
        <span className="text-white/60 text-[9px] tracking-[0.15em] uppercase mt-2 font-medium flex items-center gap-2">
          View Work 
          <motion.span
            initial={{ x: -4 }}
            whileInView={{ x: 0 }}
            className="inline-block"
          >→</motion.span>
        </span>
      </div>

      {/* Corner index */}
      <div className="absolute top-5 right-5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
        <span className="text-white/40 text-[10px] font-mono tracking-widest">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
    </motion.div>
  );
}

export default function MinimalGallery({ items }: MinimalGalleryProps) {
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-[2px] p-5 sm:p-[50px] sm:ml-[210px] pb-20">
        {items.map((item, idx) => (
          <GalleryItem
            key={idx}
            item={item}
            index={idx}
            onSelect={setActiveImageIndex}
          />
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {activeImageIndex !== null && (
          <GalleryLightbox
            items={items}
            activeIndex={activeImageIndex}
            onClose={() => setActiveImageIndex(null)}
            onChangeIndex={setActiveImageIndex}
          />
        )}
      </AnimatePresence>
    </>
  );
}
