interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "dev" | "design" | "illustration";
  className?: string;
}

const variantStyles: Record<string, string> = {
  default: "bg-primary/10 text-primary border-primary/20",
  dev: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
  design: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
  illustration: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
};

export default function Badge({
  children,
  variant = "default",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 text-xs font-medium rounded-full border
        ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
