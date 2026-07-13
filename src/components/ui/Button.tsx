"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  className?: string;
  icon?: ReactNode;
  disabled?: boolean;
  type?: "button" | "submit";
  onClick?: () => void;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-white hover:bg-primary-hover shadow-md hover:shadow-lg",
  secondary:
    "bg-surface text-text-primary border border-border hover:border-primary hover:text-primary",
  outline:
    "border-2 border-primary text-primary hover:bg-primary hover:text-white",
  ghost:
    "text-text-secondary hover:text-text-primary hover:bg-surface",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm rounded-lg gap-1.5",
  md: "px-6 py-2.5 text-sm rounded-xl gap-2",
  lg: "px-8 py-3.5 text-base rounded-xl gap-2.5",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  className = "",
  icon,
  disabled = false,
  type = "button",
  onClick,
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center font-medium transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

  const combinedClassName = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  const hoverAnimation = disabled ? undefined : { scale: 1.02 };
  const tapAnimation = disabled ? undefined : { scale: 0.98 };
  const springTransition = { type: "spring" as const, stiffness: 400, damping: 20 };

  if (href) {
    return (
      <motion.div
        whileHover={hoverAnimation}
        whileTap={tapAnimation}
        transition={springTransition}
      >
        <Link href={href} className={combinedClassName}>
          {children}
          {icon && <span className="inline-flex">{icon}</span>}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      type={type}
      className={combinedClassName}
      disabled={disabled}
      onClick={onClick}
      whileHover={hoverAnimation}
      whileTap={tapAnimation}
      transition={springTransition}
    >
      {children}
      {icon && <span className="inline-flex">{icon}</span>}
    </motion.button>
  );
}
