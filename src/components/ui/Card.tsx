"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

export default function Card({
  children,
  className = "",
  hover = true,
  onClick,
}: CardProps) {
  return (
    <motion.div
      className={`relative bg-surface rounded-[var(--radius-md)] border border-border
        overflow-hidden ${hover ? "cursor-pointer" : ""} ${className}`}
      whileHover={
        hover
          ? {
              y: -4,
              boxShadow:
                "0 10px 25px -5px rgba(0,0,0,0.1), 0 0 0 1px rgba(99,102,241,0.1)",
            }
          : undefined
      }
      transition={{ duration: 0.25, ease: "easeOut" }}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
}
