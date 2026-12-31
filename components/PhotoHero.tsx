"use client";

import { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, Phone } from "lucide-react";
import { siteData } from "@/data/siteData";
import { pageContainer } from "@/lib/pageStyles";
import { cn } from "@/lib/utils";

interface PhotoHeroProps {
  /** Shown beside the text; without a photo the text is centred */
  image?: string;
  imageAlt?: string;
  /** Shape of the photo; match the file so nobody gets cropped out */
  aspectClass?: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  /** Text of the booking button; leave out to hide the booking and call buttons */
  bookLabel?: string;
  children?: ReactNode;
}

export default function PhotoHero({ image, imageAlt = "", aspectClass = "aspect-[3/2]", eyebrow, title, subtitle, bookLabel, children }: PhotoHeroProps) {
  const centered = !image;

  return (
    <section className="pt-28 sm:pt-32 lg:pt-36 pb-12 sm:pb-16 lg:pb-20 bg-[#1B69B6] text-[#FFFFFF] relative overflow-hidden">
      <div className="absolute -top-40 -right-40 w-[560px] h-[560px] rounded-full bg-[#43ACE0]/25 blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-52 -left-40 w-[560px] h-[560px] rounded-full bg-[#0B2545]/50 blur-[120px] pointer-events-none" />

      <div className={cn(pageContainer, "relative z-10 grid grid-cols-1 gap-8 sm:gap-10 lg:gap-16 items-center", centered ? "text-center" : "lg:grid-cols-2")}>
        {image && (
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: "easeOut" }}>
            <div className={cn("relative w-full rounded-3xl overflow-hidden border-4 border-[#FFFFFF] shadow-2xl", aspectClass)}>
              <Image src={image} alt={imageAlt} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            </div>
          </motion.div>
        )}

        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: "easeOut", delay: centered ? 0 : 0.12 }}>
          <span className="block text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#93C5FD] mb-2 sm:mb-3">{eyebrow}</span>
          <h1 className="font-sans text-4xl sm:text-5xl xl:text-6xl 2xl:text-7xl font-black tracking-tight leading-[1.05]">{title}</h1>
          <p className={cn("font-sans text-sm sm:text-lg font-semibold text-[#FFFFFF]/85 leading-relaxed mt-3 sm:mt-4", centered ? "max-w-2xl mx-auto text-balance" : "max-w-xl")}>{subtitle}</p>
          {children}

          {bookLabel && (
            <div className={cn("flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4 mt-7 sm:mt-10", centered && "sm:justify-center")}>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#FF7A00] text-[#FFFFFF] text-sm font-extrabold hover:bg-[#FFFFFF] hover:text-[#0B2545] transition-colors duration-300 shadow-lg"
              >
                <Calendar className="w-4 h-4" />
                <span>{bookLabel}</span>
              </Link>
              <a
                href={`tel:${siteData.phoneRaw}`}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#FFFFFF]/15 border border-[#FFFFFF]/30 text-[#FFFFFF] text-sm font-extrabold hover:bg-[#FFFFFF] hover:text-[#0B2545] transition-colors duration-300"
              >
                <Phone className="w-4 h-4" />
                <span>469-809-1919</span>
              </a>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
