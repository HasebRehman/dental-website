"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { ArrowRight, Calendar, ChevronDown, Clock, Phone } from "lucide-react";
import { NavDropdownItem } from "@/components/NavDropdown";
import { siteData } from "@/data/siteData";
import { cn } from "@/lib/utils";

export interface MobileMenuEntry {
  label: string;
  active: boolean;
  /** A plain link, or a section that opens its own links */
  href?: string;
  items?: NavDropdownItem[];
}

const smooth = [0.22, 1, 0.36, 1] as const;

// The panel fades in under the header, then its rows follow one after another
const panel: Variants = {
  hidden: { opacity: 0, transition: { duration: 0.28, ease: "easeInOut" } },
  visible: { opacity: 1, transition: { duration: 0.3, ease: "easeOut", delayChildren: 0.06, staggerChildren: 0.05 } },
};
const row: Variants = {
  hidden: { opacity: 0, y: -14, transition: { duration: 0.2, ease: "easeIn" } },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: smooth } },
};

const rowClass = "w-full flex items-center justify-between gap-4 py-4 text-left text-xl font-extrabold tracking-tight transition-colors duration-300 focus:outline-none focus-visible:text-[#FF7A00]";

/** Full-screen menu under the header on phones and tablets */
export default function MobileMenu({ id, entries, onClose }: { id: string; entries: MobileMenuEntry[]; onClose: () => void }) {
  const pathname = usePathname();
  const baseId = useId();
  // The section holding the current page starts open
  const [openSection, setOpenSection] = useState(() => entries.find((entry) => entry.items && entry.active)?.label ?? null);

  return (
    <motion.div
      id={id}
      variants={panel}
      initial="hidden"
      animate="visible"
      exit="hidden"
      data-lenis-prevent
      className="lg:hidden absolute top-full left-0 right-0 h-[calc(100dvh-100%)] overflow-y-auto overscroll-contain bg-[#FFFFFF] text-[#0B2545] font-sans"
    >
      <div className="min-h-full max-w-xl mx-auto flex flex-col px-6 pt-3 pb-6">
        <nav aria-label="Mobile">
          <ul>
            {entries.map(({ label, active, href, items }) => {
              const open = openSection === label;
              const sectionId = `${baseId}-${label}`;
              return (
                <motion.li key={label} variants={row} className="border-b border-[#E2E8F0] last:border-b-0">
                  {href ? (
                    <Link href={href} onClick={onClose} aria-current={active ? "page" : undefined} className={cn(rowClass, active && "text-[#1B69B6]")}>
                      {label}
                      <ArrowRight className={cn("w-5 h-5 shrink-0", active ? "text-[#1B69B6]" : "text-[#94A3B8]")} />
                    </Link>
                  ) : (
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={sectionId}
                      onClick={() => setOpenSection(open ? null : label)}
                      className={cn(rowClass, "cursor-pointer", (active || open) && "text-[#1B69B6]")}
                    >
                      {label}
                      <ChevronDown className={cn("w-5 h-5 shrink-0 transition-[transform,color] duration-300", open ? "rotate-180 text-[#1B69B6]" : "text-[#94A3B8]")} />
                    </button>
                  )}

                  {items && (
                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          id={sectionId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: smooth }}
                          className="overflow-hidden"
                        >
                          <ul className="mb-4 p-2 rounded-2xl bg-[#F0F6FF] space-y-1">
                            {items.map((item) => {
                              const isCurrent = pathname === item.href;
                              return (
                                <li key={item.href}>
                                  <Link
                                    href={item.href}
                                    onClick={onClose}
                                    aria-current={isCurrent ? "page" : undefined}
                                    className={cn(
                                      "flex items-center gap-3.5 p-3 rounded-xl transition-colors duration-300 active:bg-[#FFFFFF] focus:outline-none focus-visible:bg-[#FFFFFF]",
                                      isCurrent && "bg-[#FFFFFF]"
                                    )}
                                  >
                                    <span
                                      className={cn(
                                        "shrink-0 w-11 h-11 rounded-xl flex items-center justify-center",
                                        isCurrent ? "bg-[#1B69B6] text-[#FFFFFF]" : "bg-[#FFFFFF] text-[#1B69B6]"
                                      )}
                                    >
                                      <item.icon className="w-5 h-5" />
                                    </span>
                                    <span className="min-w-0">
                                      <span className={cn("block text-[15px] font-bold", isCurrent && "text-[#1B69B6]")}>{item.title}</span>
                                      <span className="block text-xs font-medium text-[#64748B] mt-0.5">{item.description}</span>
                                    </span>
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </motion.li>
              );
            })}
          </ul>
        </nav>

        <motion.div variants={row} className="mt-auto pt-6">
          <div className="flex flex-col gap-3">
            <Link
              href="/contact"
              onClick={onClose}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-[#FF7A00] text-[#FFFFFF] text-sm font-extrabold hover:bg-[#1B69B6] transition-colors duration-300"
            >
              <Calendar className="w-4 h-4" />
              Book Appointment
            </Link>
            <a
              href={`tel:${siteData.phoneRaw}`}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full border border-[#CBD5E1] text-sm font-extrabold hover:border-[#1B69B6] hover:text-[#1B69B6] transition-colors duration-300"
            >
              <Phone className="w-4 h-4" />
              Call {siteData.phone}
            </a>
          </div>
          <p className="flex items-start justify-center gap-2 mt-5 text-xs font-medium text-[#64748B] leading-relaxed">
            <Clock className="w-4 h-4 shrink-0 text-[#1B69B6] mt-px" />
            <span>
              Mon 1–7 PM, Tue–Fri 10 AM–7 PM, Sat 10 AM–2 PM
            </span>
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}
