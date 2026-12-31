"use client";

import { KeyboardEvent, useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import { siteData } from "@/data/siteData";
import { cn } from "@/lib/utils";
import { useDismiss } from "@/lib/useDismiss";

interface DatePickerProps {
  label: string;
  /** Selected date as YYYY-MM-DD, or an empty string */
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  align?: "left" | "right";
  className?: string;
}

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const closedDays = siteData.hours.filter((entry) => entry.time === "Closed").map((entry) => WEEKDAYS.indexOf(entry.day));

const startOfToday = () => {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
};
const addDays = (date: Date, days: number) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
const addMonths = (date: Date, months: number) => {
  const lastDay = new Date(date.getFullYear(), date.getMonth() + months + 1, 0).getDate();
  return new Date(date.getFullYear(), date.getMonth() + months, Math.min(date.getDate(), lastDay));
};
const toIso = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
const fromIso = (iso: string) => {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day);
};
const isClosed = (date: Date) => closedDays.includes(date.getDay());

export default function DatePicker({ label, value, onChange, placeholder = "Preferred Date", align = "left", className }: DatePickerProps) {
  const [open, setOpen] = useState(false);
  // The day keyboard focus sits on; its month is the month on screen. Set when the calendar opens.
  const [cursor, setCursor] = useState<Date | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const cursorRef = useRef<HTMLButtonElement>(null);
  const moveFocus = useRef(false);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(rootRef, open, close);

  // Follow the cursor with real focus, but leave focus on the month arrows when those are clicked
  useEffect(() => {
    if (open && moveFocus.current) {
      cursorRef.current?.focus({ preventScroll: true });
      moveFocus.current = false;
    }
  }, [open, cursor]);

  const today = startOfToday();

  const goTo = (date: Date, focusDay: boolean) => {
    moveFocus.current = focusDay;
    setCursor(date < today ? today : date);
  };

  const openCalendar = () => {
    let start = value ? fromIso(value) : today;
    if (start < today) start = today;
    while (isClosed(start)) start = addDays(start, 1);
    goTo(start, true);
    setOpen(true);
  };

  const closeAndRefocus = () => {
    close();
    triggerRef.current?.focus({ preventScroll: true });
  };

  const choose = (date: Date) => {
    if (date < today || isClosed(date)) return;
    onChange(toIso(date));
    closeAndRefocus();
  };

  const handleGridKeyDown = (event: KeyboardEvent) => {
    if (!cursor) return;
    const targets: Record<string, Date> = {
      ArrowLeft: addDays(cursor, -1),
      ArrowRight: addDays(cursor, 1),
      ArrowUp: addDays(cursor, -7),
      ArrowDown: addDays(cursor, 7),
      PageUp: addMonths(cursor, -1),
      PageDown: addMonths(cursor, 1),
    };
    if (targets[event.key]) {
      event.preventDefault();
      goTo(targets[event.key], true);
    }
  };

  const monthStart = cursor && new Date(cursor.getFullYear(), cursor.getMonth(), 1);
  const daysInMonth = cursor ? new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0).getDate() : 0;
  const arrowClass =
    "w-8 h-8 rounded-full flex items-center justify-center text-[#1B69B6] hover:bg-[#EBF3FF] transition-colors cursor-pointer disabled:opacity-30 disabled:pointer-events-none";

  return (
    <div
      ref={rootRef}
      className="relative"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.preventDefault();
          closeAndRefocus();
        }
      }}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-label={`${label}: ${value ? fromIso(value).toLocaleDateString("en-US", { dateStyle: "full" }) : "not selected"}`}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => (open ? close() : openCalendar())}
        className={cn(className, "flex items-center justify-between gap-2 text-left cursor-pointer", open && "border-[#1B69B6]")}
      >
        <span className={cn("truncate", !value && "text-[#64748B]")}>
          {value
            ? fromIso(value).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" })
            : placeholder}
        </span>
        <CalendarDays className="w-4 h-4 shrink-0 text-[#1B69B6]" />
      </button>

      <AnimatePresence>
        {open && cursor && monthStart && (
          <motion.div
            role="dialog"
            aria-label={`Choose ${label.toLowerCase()}`}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className={cn(
              "absolute z-30 top-full mt-2 w-full min-w-[264px] sm:w-72 p-3 rounded-2xl bg-[#FFFFFF] border border-[#CBD5E1] shadow-xl",
              align === "right" ? "right-0" : "left-0"
            )}
          >
            <div className="flex items-center justify-between mb-2">
              <button
                type="button"
                aria-label="Previous month"
                disabled={monthStart <= today}
                onClick={() => goTo(addMonths(cursor, -1), false)}
                className={arrowClass}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div aria-live="polite" className="text-sm font-extrabold text-[#0B2545]">
                {monthStart.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
              </div>
              <button type="button" aria-label="Next month" onClick={() => goTo(addMonths(cursor, 1), false)} className={arrowClass}>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-7 text-center text-[10px] font-bold uppercase text-[#64748B] mb-1" aria-hidden="true">
              {WEEKDAYS.map((day) => (
                <span key={day} className="py-1">{day.slice(0, 2)}</span>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-y-0.5 justify-items-center" onKeyDown={handleGridKeyDown}>
              {Array.from({ length: daysInMonth }, (_, index) => {
                const date = addDays(monthStart, index);
                const iso = toIso(date);
                const unavailable = date < today || isClosed(date);
                const isSelected = iso === value;
                const isCursor = iso === toIso(cursor);
                return (
                  <button
                    key={iso}
                    ref={isCursor ? cursorRef : undefined}
                    type="button"
                    tabIndex={isCursor ? 0 : -1}
                    aria-label={date.toLocaleDateString("en-US", { dateStyle: "full" }) + (isClosed(date) ? ", closed" : "")}
                    aria-pressed={isSelected}
                    aria-disabled={unavailable}
                    onClick={() => choose(date)}
                    style={index === 0 ? { gridColumnStart: monthStart.getDay() + 1 } : undefined}
                    className={cn(
                      "w-9 h-9 rounded-full text-xs font-semibold text-[#0B2545] border border-transparent transition-colors cursor-pointer hover:bg-[#EBF3FF] focus:outline-none focus-visible:border-[#1B69B6]",
                      iso === toIso(today) && "text-[#FF7A00] font-extrabold",
                      unavailable && "text-[#CBD5E1] font-normal cursor-not-allowed hover:bg-transparent",
                      isSelected && "bg-[#1B69B6] text-[#FFFFFF] hover:bg-[#1B69B6]"
                    )}
                  >
                    {date.getDate()}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
