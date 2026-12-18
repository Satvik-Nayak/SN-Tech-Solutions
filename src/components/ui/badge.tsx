import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "cyan" | "purple" | "outline" | "emerald";
}

export function Badge({ className, variant = "default", children, ...props }: BadgeProps) {
  const styles: Record<NonNullable<BadgeProps["variant"]>, string> = {
    default:
      "bg-slate-200/80 text-slate-800 dark:bg-slate-800/80 dark:text-slate-200 border border-slate-300/60 dark:border-slate-700/70",
    cyan: "sn-accent sn-accent-surface sn-accent-border border",
    purple: "sn-secondary-accent sn-secondary-surface sn-secondary-border border",
    emerald: "sn-secondary-accent sn-secondary-surface sn-secondary-border border",
    outline: "bg-transparent text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-medium",
        styles[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
