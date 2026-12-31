"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ArrowRight, ChevronDown, LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { useDismiss } from "@/lib/useDismiss";

export interface NavDropdownItem {
  href: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

interface NavDropdownProps {
  label: string;
  active: boolean;
  items: NavDropdownItem[];
}

export default function NavDropdown({ label, active, items }: NavDropdownProps) {
  const pathname = usePathname();
  const panelId = useId();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const close = useCallback(() => setOpen(false), []);
  useDismiss(rootRef, open, close);
  useEffect(() => () => clearTimeout(closeTimer.current), []);

  return (
    <div
      ref={rootRef}
      className="relative py-1"
      onPointerEnter={(event) => {
        if (event.pointerType !== "mouse") return;
        clearTimeout(closeTimer.current);
        setOpen(true);
      }}
      onPointerLeave={(event) => {
        // Short grace period, so a slightly off-course mouse doesn't close the menu
        if (event.pointerType === "mouse") closeTimer.current = setTimeout(close, 140);
      }}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          close();
          triggerRef.current?.focus();
        }
      }}
    >
      {/* Opens on hover with a mouse; tap or Enter/Space toggles it */}
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={(event) => {
          if ((event.nativeEvent as PointerEvent).pointerType !== "mouse") setOpen((current) => !current);
        }}
        className={cn(
          "cursor-default whitespace-nowrap transition-colors flex items-center gap-1 py-1",
          active ? "text-[#1B69B6] font-black" : "font-semibold",
          open && "text-[#1B69B6]"
        )}
      >
        <span>{label}</span>
        <ChevronDown
          className={cn("w-3.5 h-3.5 transition-transform duration-300", active || open ? "text-[#1B69B6]" : "text-[#64748B]", open && "rotate-180")}
        />
      </button>

      <MotionConfig reducedMotion="user">
        <AnimatePresence>
          {open && (
            // pt-3 keeps the space between label and panel hoverable
            <motion.div
              id={panelId}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="absolute top-full -left-6 z-50 pt-3 w-80 text-left"
            >
              <span aria-hidden="true" className="absolute top-[7px] left-12 w-3 h-3 rotate-45 rounded-tl-[3px] bg-[#FFFFFF] border-t border-l border-[#E2E8F0] z-10" />
              <div className="rounded-2xl bg-[#FFFFFF] border border-[#E2E8F0] shadow-[0_20px_50px_-12px_rgba(11,37,69,0.25)] p-2 flex flex-col gap-1">
                {items.map((item, index) => {
                  const isCurrent = pathname === item.href;
                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.25, delay: 0.05 + index * 0.05, ease: "easeOut" }}
                    >
                      <Link
                        href={item.href}
                        onClick={close}
                        aria-current={isCurrent ? "page" : undefined}
                        className={cn(
                          "group flex items-center gap-3.5 p-3 rounded-xl transition-colors hover:bg-[#F0F6FF] focus:outline-none focus-visible:bg-[#F0F6FF]",
                          isCurrent && "bg-[#F0F6FF]"
                        )}
                      >
                        <span
                          className={cn(
                            "w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-200 bg-[#EBF3FF] text-[#1B69B6] group-hover:bg-[#1B69B6] group-hover:text-[#FFFFFF]",
                            isCurrent && "bg-[#1B69B6] text-[#FFFFFF]"
                          )}
                        >
                          <item.icon className="w-[18px] h-[18px]" />
                        </span>
                        <span className="flex-1 min-w-0">
                          <span className={cn("block text-[13px] font-bold text-[#0B2545] transition-colors group-hover:text-[#1B69B6]", isCurrent && "text-[#1B69B6]")}>
                            {item.title}
                          </span>
                          <span className="block text-[11px] font-medium text-[#64748B] mt-0.5">{item.description}</span>
                        </span>
                        <ArrowRight className="w-4 h-4 shrink-0 text-[#FF7A00] opacity-0 -translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0" />
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </MotionConfig>
    </div>
  );
}
