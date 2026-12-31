"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { pageContainer, reveal } from "@/lib/pageStyles";

export default function BookingBanner({ title, text }: { title: string; text: string }) {
  return (
    <section className="py-10 sm:py-16 lg:py-20">
      <div className={pageContainer}>
        <motion.div
          {...reveal}
          className="rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#0B2545] to-[#1B69B6] text-[#FFFFFF] p-6 sm:p-10 xl:p-14 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-12"
        >
          <div className="max-w-2xl">
            <h2 className="font-sans text-2xl sm:text-3xl xl:text-4xl font-black tracking-tight">{title}</h2>
            <p className="font-sans text-sm sm:text-base text-[#FFFFFF]/85 leading-relaxed mt-2 sm:mt-3">{text}</p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#FF7A00] text-[#FFFFFF] text-sm font-extrabold whitespace-nowrap hover:bg-[#FFFFFF] hover:text-[#0B2545] transition-colors duration-300 shadow-lg shrink-0"
          >
            <span>Book Appointment</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
