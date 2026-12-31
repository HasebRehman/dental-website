"use client";

import { useId } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AccordionItem {
  id: string;
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
  /** The open question, or null when all are closed */
  openId: string | null;
  onChange: (id: string | null) => void;
}

/** Questions that open their answer; one is open at a time */
export default function Accordion({ items, openId, onChange }: AccordionProps) {
  const baseId = useId();

  return (
    <ul className="space-y-3 sm:space-y-4">
      {items.map((item) => {
        const open = item.id === openId;
        const panelId = `${baseId}-${item.id}`;
        return (
          <li
            key={item.id}
            className={cn(
              "rounded-2xl bg-[#FFFFFF] border overflow-hidden transition-[border-color,box-shadow] duration-300",
              open ? "border-[#1B69B6]/40 shadow-lg" : "border-[#E2E8F0] shadow-sm hover:border-[#1B69B6]/40"
            )}
          >
            <h3>
              <button
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => onChange(open ? null : item.id)}
                className="group w-full flex items-center justify-between gap-4 p-4 sm:p-6 text-left cursor-pointer focus:outline-none focus-visible:bg-[#F0F6FF]"
              >
                <span
                  className={cn(
                    "font-sans text-[15px] sm:text-lg font-extrabold leading-snug transition-colors duration-300 group-hover:text-[#1B69B6]",
                    open ? "text-[#1B69B6]" : "text-[#0B2545]"
                  )}
                >
                  {item.question}
                </span>
                <span
                  className={cn(
                    "shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-colors duration-300",
                    open ? "bg-[#1B69B6] text-[#FFFFFF]" : "bg-[#EBF3FF] text-[#1B69B6]"
                  )}
                >
                  <ChevronDown className={cn("w-4 h-4 transition-transform duration-300", open && "rotate-180")} />
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  id={panelId}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                >
                  <p className="px-4 sm:px-6 pb-5 sm:pb-7 sm:pr-20 text-sm sm:text-base text-[#475569] leading-relaxed">{item.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
