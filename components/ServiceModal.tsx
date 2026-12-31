"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity, Baby, Calendar, CheckCircle2, ClipboardCheck, Crown, HeartPulse, Layers, Phone, Puzzle, Siren, Smile, Sparkles, X,
  type LucideIcon,
} from "lucide-react";
import ServiceDetails from "@/components/ServiceDetails";
import { ServiceItem } from "@/data/services";
import { siteData } from "@/data/siteData";
import { cn } from "@/lib/utils";

const serviceIcons: Record<string, LucideIcon> = {
  "exams-cleanings": ClipboardCheck,
  "childrens-dentistry": Baby,
  "periodontal-therapy": HeartPulse,
  "tooth-colored-fillings": Layers,
  "crowns-bridges": Crown,
  "teeth-whitening": Sparkles,
  "root-canal-therapy": Activity,
  invisalign: Smile,
  emergencies: Siren,
  "missing-teeth": Puzzle,
};

interface ServiceModalProps {
  /** The open service, or null when closed */
  service: ServiceItem | null;
  onClose: () => void;
}

export default function ServiceModal({ service, onClose }: ServiceModalProps) {
  return <AnimatePresence>{service && <ServiceDialog key="service-modal" service={service} onClose={onClose} />}</AnimatePresence>;
}

function ServiceDialog({ service, onClose }: { service: ServiceItem; onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const Icon = serviceIcons[service.id] ?? Smile;

  // The page behind stays still. Focus starts on the text, so the arrow keys scroll it,
  // and returns to the clicked card afterwards.
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    bodyRef.current?.focus({ preventScroll: true });
    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      opener?.focus({ preventScroll: true });
    };
  }, []);

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") onClose();
    if (event.key !== "Tab") return;
    // Keep Tab inside the modal; buttons hidden at this screen size are skipped
    const items = Array.from(dialogRef.current?.querySelectorAll<HTMLElement>("a, button") ?? []).filter((item) => item.offsetWidth > 0);
    const current = items.indexOf(document.activeElement as HTMLElement);
    const next = event.shiftKey ? (current <= 0 ? items.length - 1 : current - 1) : (current + 1) % items.length;
    event.preventDefault();
    items[next]?.focus();
  };

  const features = (className: string) => (
    <ul className={className}>
      {service.features.map((feature) => (
        <li key={feature} className="flex items-start gap-3 text-sm font-bold leading-snug">
          <CheckCircle2 className="w-4 h-4 mt-0.5 text-[#FF7A00] shrink-0" />
          {feature}
        </li>
      ))}
    </ul>
  );

  const actions = (className: string, callClass: string) => (
    <div className={cn("gap-2.5", className)}>
      <Link
        href="/contact"
        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-full bg-[#FF7A00] text-[#FFFFFF] text-[13px] sm:text-sm font-extrabold whitespace-nowrap hover:bg-[#1B69B6] lg:hover:bg-[#FFFFFF] lg:hover:text-[#0B2545] transition-colors duration-300"
      >
        <Calendar className="w-4 h-4" />
        <span>Book Appointment</span>
      </Link>
      <a
        href={`tel:${siteData.phoneRaw}`}
        aria-label="Call 469-809-1919"
        className={cn(
          "inline-flex items-center justify-center gap-2 px-4 sm:px-7 py-3.5 rounded-full border text-[13px] sm:text-sm font-extrabold whitespace-nowrap transition-colors duration-300",
          callClass
        )}
      >
        <Phone className="w-4 h-4" />
        <span className="hidden sm:inline">469-809-1919</span>
        <span className="sm:hidden">Call</span>
      </a>
    </div>
  );

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      data-lenis-prevent
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      onClick={onClose}
      onKeyDown={handleKeyDown}
      className="fixed inset-0 z-50 bg-[#0B2545]/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.97 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        onClick={(event) => event.stopPropagation()}
        className="relative w-full max-w-6xl max-h-[88dvh] lg:h-[min(88dvh,760px)] rounded-2xl sm:rounded-3xl bg-[#FFFFFF] text-[#0B2545] text-left shadow-2xl flex flex-col lg:flex-row overflow-hidden"
      >
        {/* Summary: a slim header on small screens, a side panel on large ones */}
        <div className="relative shrink-0 lg:w-[380px] xl:w-[420px] overflow-hidden bg-gradient-to-br from-[#1B69B6] to-[#0B2545] text-[#FFFFFF]">
          <Icon aria-hidden strokeWidth={1} className="hidden lg:block absolute -right-16 -top-10 w-72 h-72 text-[#FFFFFF]/[0.07]" />
          <div className="relative lg:h-full lg:overflow-y-auto flex lg:flex-col items-center lg:items-stretch gap-3.5 lg:gap-0 p-4 pr-16 sm:p-6 sm:pr-20 lg:p-8 xl:p-10">
            <span className="shrink-0 w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-2xl bg-[#FFFFFF] text-[#1B69B6] flex items-center justify-center">
              <Icon className="w-6 h-6 lg:w-8 lg:h-8" strokeWidth={1.75} />
            </span>
            <div className="lg:mt-6">
              <h2 id="service-modal-title" className="font-sans text-lg sm:text-2xl xl:text-3xl font-black tracking-tight leading-tight">
                {service.title}
              </h2>
              <p className="text-xs sm:text-sm font-bold text-[#93C5FD] mt-1 lg:mt-2">{service.subtitle}</p>
            </div>
            {features("hidden lg:block space-y-3.5 mt-6 pt-6 border-t border-[#FFFFFF]/20")}
            {actions("hidden lg:flex flex-col mt-auto pt-6", "border-[#FFFFFF]/30 bg-[#FFFFFF]/10 hover:bg-[#FFFFFF] hover:text-[#0B2545]")}
          </div>
        </div>

        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute z-10 top-5 right-4 sm:top-8 sm:right-6 lg:top-6 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#EBF3FF] text-[#1B69B6] hover:bg-[#FF7A00] hover:text-[#FFFFFF] transition-colors duration-300 flex items-center justify-center cursor-pointer focus:outline-none focus-visible:bg-[#FF7A00] focus-visible:text-[#FFFFFF]"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative flex-1 min-h-0 min-w-0 flex flex-col">
          <div ref={bodyRef} tabIndex={-1} className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 sm:px-8 lg:pl-10 lg:pr-24 py-5 sm:py-8 lg:py-10 font-sans focus:outline-none">
            {features("lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 p-5 mb-6 rounded-2xl bg-[#F0F6FF]")}
            <ServiceDetails serviceId={service.id} />
          </div>
          {/* Soft edge, showing that the text continues */}
          <div className="hidden lg:block absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#FFFFFF] to-transparent pointer-events-none" />
        </div>

        {/* On small screens the buttons stay visible under the text */}
        {actions("flex lg:hidden shrink-0 px-4 sm:px-8 py-3.5 border-t border-[#E2E8F0]", "border-[#CBD5E1] hover:border-[#1B69B6] hover:text-[#1B69B6]")}
      </motion.div>
    </motion.div>
  );
}
