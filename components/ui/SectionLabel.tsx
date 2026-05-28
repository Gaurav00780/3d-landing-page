"use client";

import { cn } from "@/lib/utils";

interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
  number?: string;
}

export default function SectionLabel({ children, className, number }: SectionLabelProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      {number && (
        <span className="text-section-label" style={{ color: "var(--champagne)" }}>
          {number}
        </span>
      )}
      <div className="w-6 h-[1px]" style={{ background: "var(--stone)" }} />
      <span className="text-section-label">{children}</span>
    </div>
  );
}
