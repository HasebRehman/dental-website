"use client";

import { ReactNode, useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface LightboxPhoto {
  id: string;
  image: string;
  alt: string;
  /** With a title, the photo is shown on a card with its text */
  title?: string;
  description?: string;
}

interface ImageLightboxProps {
  photos: LightboxPhoto[];
  /** Index of the open photo, or null when closed */
  index: number | null;
  onChange: (index: number | null) => void;
  /** Extra line under the description, on cards with text */
  note?: ReactNode;
}

export default function ImageLightbox({ photos, index, onChange, note }: ImageLightboxProps) {
  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {index !== null && <LightboxDialog key="lightbox" photos={photos} index={index} onChange={onChange} note={note} />}
      </AnimatePresence>
    </MotionConfig>
  );
}

function LightboxDialog({ photos, index, onChange, note }: ImageLightboxProps & { index: number }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const close = () => onChange(null);
  const step = (offset: number) => onChange((index + offset + photos.length) % photos.length);

  // Focus moves into the dialog and returns to the clicked photo afterwards.
  // Scrolling is blocked here instead of hiding the scrollbar, so the page behind never shifts.
  useEffect(() => {
    const dialog = dialogRef.current;
    const opener = document.activeElement as HTMLElement | null;
    const blockScroll = (event: Event) => event.preventDefault();
    dialog?.focus({ preventScroll: true });
    dialog?.addEventListener("wheel", blockScroll, { passive: false });
    dialog?.addEventListener("touchmove", blockScroll, { passive: false });
    return () => {
      dialog?.removeEventListener("wheel", blockScroll);
      dialog?.removeEventListener("touchmove", blockScroll);
      opener?.focus({ preventScroll: true });
    };
  }, []);

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Tab") {
      const buttons = Array.from(dialogRef.current?.querySelectorAll("button") ?? []);
      const current = buttons.indexOf(document.activeElement as HTMLButtonElement);
      const next = event.shiftKey ? (current <= 0 ? buttons.length - 1 : current - 1) : (current + 1) % buttons.length;
      event.preventDefault();
      buttons[next]?.focus();
      return;
    }
    if (event.key === "Escape") close();
    else if (event.key === "ArrowLeft") step(-1);
    else if (event.key === "ArrowRight") step(1);
    else if (!["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
  };

  const hasText = Boolean(photos[index].title);

  const buttonClass =
    "z-10 shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#FFFFFF] text-[#1B69B6] shadow-lg hover:bg-[#FF7A00] hover:text-[#FFFFFF] transition-colors flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00]";

  const arrow = (direction: "previous" | "next", className: string) => (
    <button
      type="button"
      aria-label={direction === "next" ? "Next photo" : "Previous photo"}
      onClick={(event) => {
        event.stopPropagation();
        step(direction === "next" ? 1 : -1);
      }}
      className={cn(buttonClass, className)}
    >
      {direction === "next" ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
    </button>
  );

  // All photos are stacked, so moving between them is a plain crossfade
  const images = photos.map((photo, photoIndex) => (
    <Image
      key={photo.id}
      src={photo.image}
      alt={photo.alt}
      fill
      loading="eager"
      draggable={false}
      sizes="(max-width: 844px) 92vw, 760px"
      aria-hidden={photoIndex !== index}
      className={cn("object-cover transition-opacity duration-300", photoIndex === index ? "opacity-100" : "opacity-0")}
    />
  ));

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      tabIndex={-1}
      data-lenis-prevent
      onClick={close}
      onKeyDown={handleKeyDown}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#000000]/80 backdrop-blur-md touch-none focus:outline-none"
    >
      <motion.div
        onClick={(event) => event.stopPropagation()}
        onPanEnd={(_, info) => {
          if (Math.abs(info.offset.x) > 50) step(info.offset.x > 0 ? -1 : 1);
        }}
        initial={{ opacity: 0, y: 30, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.96 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "relative rounded-3xl overflow-hidden shadow-2xl select-none",
          hasText
            ? "flex flex-col landscape:flex-row bg-[#FFFFFF]"
            : "w-[min(90vw,76vh,760px)] aspect-square border-4 border-[#FFFFFF] bg-[#0B2545]"
        )}
      >
        {hasText ? (
          <>
            {/* The photos are square: beside the text on wide screens, above it on tall ones */}
            <div className="relative shrink-0 aspect-square w-[min(92vw,54vh)] landscape:w-[min(84vh,calc(92vw-20rem),700px)] bg-[#0B2545]">{images}</div>
            <div className="flex flex-col w-[min(92vw,54vh)] landscape:w-80 xl:landscape:w-96 p-5 sm:p-6 xl:landscape:p-9">
              {/* Texts are stacked too, so the card keeps its size from photo to photo */}
              <div className="grid flex-1 items-start landscape:items-center">
                {photos.map((photo, photoIndex) => (
                  <div
                    key={photo.id}
                    aria-hidden={photoIndex !== index}
                    className={cn("[grid-area:1/1] transition-opacity duration-300", photoIndex === index ? "opacity-100" : "opacity-0")}
                  >
                    <span className="block w-10 h-1 rounded-full bg-[#FF7A00] mb-3 xl:landscape:mb-5" />
                    <h3 className="font-sans text-lg sm:text-xl xl:text-3xl font-black text-[#0B2545] tracking-tight leading-tight">{photo.title}</h3>
                    <p className="font-sans text-xs sm:text-sm text-[#475569] leading-relaxed mt-2 xl:mt-4">{photo.description}</p>
                  </div>
                ))}
              </div>
              {note && <div className="mt-4 pt-4 border-t border-[#E2E8F0]">{note}</div>}
              <div className="flex items-center justify-between mt-4">
                {arrow("previous", "bg-[#EBF3FF] shadow-none")}
                <span aria-live="polite" className="text-xs font-bold text-[#64748B]">
                  {index + 1} / {photos.length}
                </span>
                {arrow("next", "bg-[#EBF3FF] shadow-none")}
              </div>
            </div>
          </>
        ) : (
          <>
            {images}
            <div aria-live="polite" className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#0B2545]/80 text-[#FFFFFF] text-xs font-bold">
              {index + 1} / {photos.length}
            </div>
          </>
        )}
      </motion.div>

      <button type="button" aria-label="Close" onClick={close} className={cn(buttonClass, "absolute top-4 right-4 sm:top-6 sm:right-6")}>
        <X className="w-5 h-5" />
      </button>
      {!hasText && arrow("previous", "absolute top-1/2 -translate-y-1/2 left-2 sm:left-8")}
      {!hasText && arrow("next", "absolute top-1/2 -translate-y-1/2 right-2 sm:right-8")}
    </motion.div>
  );
}
