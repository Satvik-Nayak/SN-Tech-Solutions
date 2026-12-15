import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "cyan" | "purple" | "outline" | "emerald";
}

export function Badge({ className, variant = "default", children, ...props }: BadgeProps) {
  const styles: Record<NonNullable<BadgeProps["variant"]>, string> = {
    default:
      "bg-slate-200/80 text-slate-800 dark:bg-slate-800/80 dark:text-slate-200 border border-slate-300/60 dark:border-slate-700/70",
    cyan: "bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-500/30",
    purple: "bg-purple-500/10 text-purple-700 dark:text-purple-300 border border-purple-500/30",
    emerald: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30",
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
