import { cn } from "@/utils/cn";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
  variant?: "blue" | "gray" | "white";
}

export default function Badge({
  children,
  className,
  variant = "blue",
}: BadgeProps) {
  const variants = {
    blue: "bg-brand-blue/10 text-brand-blue border border-brand-blue/20",
    gray: "bg-surface-elevated text-text-secondary border border-surface-border",
    white: "bg-white/10 text-white border border-white/20",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
