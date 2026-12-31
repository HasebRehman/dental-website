"use client";

import { KeyboardEvent, useCallback, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { useDismiss } from "@/lib/useDismiss";

export interface SelectOption {
  value: string;
  label: string;
}

interface FormSelectProps {
  label: string;
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export default function FormSelect({ label, value, options, onChange, placeholder = "Select", className }: FormSelectProps) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const id = useId();
  const close = useCallback(() => setOpen(false), []);
  useDismiss(rootRef, open, close);

  const selected = options.find((option) => option.value === value);

  const openList = () => {
    setActiveIndex(Math.max(0, options.findIndex((option) => option.value === value)));
    setOpen(true);
  };

  const choose = (index: number) => {
    onChange(options[index].value);
    close();
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Tab") return close();
    const last = options.length - 1;
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(event.key)) {
        event.preventDefault();
        openList();
      }
      return;
    }
    const actions: Record<string, () => void> = {
      ArrowDown: () => setActiveIndex((index) => Math.min(last, index + 1)),
      ArrowUp: () => setActiveIndex((index) => Math.max(0, index - 1)),
      Home: () => setActiveIndex(0),
      End: () => setActiveIndex(last),
      Enter: () => choose(activeIndex),
      " ": () => choose(activeIndex),
      Escape: close,
    };
    if (actions[event.key]) {
      event.preventDefault();
      actions[event.key]();
    }
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        role="combobox"
        aria-label={`${label}: ${selected?.label ?? placeholder}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-activedescendant={open ? `${id}-${activeIndex}` : undefined}
        onClick={() => (open ? close() : openList())}
        onKeyDown={handleKeyDown}
        className={cn(className, "flex items-center justify-between gap-2 text-left cursor-pointer", open && "border-[#1B69B6]")}
      >
        <span className={cn("truncate", !selected && "text-[#64748B]")}>{selected?.label ?? placeholder}</span>
        <ChevronDown className={cn("w-4 h-4 shrink-0 text-[#1B69B6] transition-transform duration-200", open && "rotate-180")} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            id={`${id}-list`}
            role="listbox"
            aria-label={label}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute z-30 top-full left-0 right-0 mt-2 p-1.5 rounded-xl bg-[#FFFFFF] border border-[#CBD5E1] shadow-xl"
          >
            {options.map((option, index) => (
              <li
                key={option.value}
                id={`${id}-${index}`}
                role="option"
                aria-selected={option.value === value}
                onClick={() => choose(index)}
                onPointerMove={() => setActiveIndex(index)}
                className={cn(
                  "flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg text-xs font-medium text-[#0B2545] cursor-pointer transition-colors",
                  index === activeIndex && "bg-[#EBF3FF] text-[#1B69B6]",
                  option.value === value && "font-bold text-[#1B69B6]"
                )}
              >
                <span>{option.label}</span>
                {option.value === value && <Check className="w-3.5 h-3.5 shrink-0" />}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
