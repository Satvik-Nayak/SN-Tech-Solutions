import React from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "sn-section-heading",
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl",
        className
      )}
    >
      {eyebrow ? <span className="sn-section-kicker">
        {eyebrow}
      </span> : null}
      <h2 className="sn-section-title">
        {title}
      </h2>
      {description ? (
        <p className="sn-section-description">
          {description}
        </p>
      ) : null}
    </div>
  );
}
