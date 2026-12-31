"use client";

import { useId } from "react";
import { MotionConfig, motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FilterTab<T extends string> {
  value: T;
  label: string;
  icon: LucideIcon;
}

interface FilterTabsProps<T extends string> {
  /** Accessible name for the group of filters */
  label: string;
  tabs: FilterTab<T>[];
  value: T;
  onChange: (value: T) => void;
}

/** Filter buttons with a highlight that slides to the selected one. Four tabs show 2x2 on small screens and in one row from lg up; two tabs always share one row. */
export default function FilterTabs<T extends string>({ label, tabs, value, onChange }: FilterTabsProps<T>) {
  const highlightId = useId();
  const oneRow = tabs.length <= 2;

  return (
    <MotionConfig reducedMotion="user">
      <div
        role="group"
        aria-label={label}
        className={cn(
          "grid grid-cols-2 w-full mx-auto gap-1.5 p-1.5 bg-[#F0F6FF] border border-[#DCE9F8]",
          oneRow ? "max-w-[420px] rounded-full" : "sm:max-w-xl lg:flex lg:max-w-none lg:w-fit rounded-3xl lg:rounded-full"
        )}
      >
        {tabs.map((tab) => {
          const selected = tab.value === value;
          return (
            <button
              key={tab.value}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(tab.value)}
              className={cn(
                "group relative flex items-center justify-center gap-2 px-2 sm:px-5 h-11 lg:h-12 rounded-full text-[11px] sm:text-[13px] font-bold whitespace-nowrap cursor-pointer transition-colors duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#1B69B6]",
                selected ? "text-[#FFFFFF]" : "text-[#334155] hover:text-[#1B69B6] hover:bg-[#FFFFFF]"
              )}
            >
              {selected && (
                <motion.span
                  layoutId={highlightId}
                  aria-hidden="true"
                  transition={{ type: "spring", stiffness: 320, damping: 32 }}
                  style={{ borderRadius: 24 }}
                  className="absolute inset-0 bg-[#1B69B6] shadow-[0_8px_20px_-6px_rgba(27,105,182,0.55)]"
                />
              )}
              <tab.icon className={cn("relative w-4 h-4 transition-colors duration-300", !oneRow && "hidden sm:block", selected ? "text-[#FFFFFF]" : "text-[#1B69B6]")} />
              <span className="relative">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </MotionConfig>
  );
}
