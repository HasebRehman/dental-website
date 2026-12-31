"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { siteData } from "@/data/siteData";
import { pageContainer, reveal } from "@/lib/pageStyles";
import { glideTo } from "@/lib/smoothScroll";
import { cn } from "@/lib/utils";

export interface LegalSection {
  id: string;
  title: string;
  content: ReactNode;
}

export const linkClass = "font-bold text-[#1B69B6] hover:text-[#FF7A00] transition-colors duration-300";

export const phoneLink = (
  <a href={`tel:${siteData.phoneRaw}`} className={linkClass}>
    {siteData.phone}
  </a>
);
export const emailLink = (
  <a href={`mailto:${siteData.email}`} className={cn(linkClass, "[overflow-wrap:anywhere]")}>
    {siteData.email}
  </a>
);

export const bullets = (items: string[]) => (
  <ul className="list-disc pl-5 space-y-2 marker:text-[#FF7A00]">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

/** Contact details closing each legal page */
export const contactDetails = (
  <address className="not-italic space-y-1">
    <div className="font-bold text-[#0B2545]">{siteData.name}</div>
    <div>{siteData.address.full}</div>
    <div>{phoneLink}</div>
    <div>{emailLink}</div>
  </address>
);

/** The body of a legal page: a list of topics beside the text */
export default function LegalSections({ sections }: { sections: LegalSection[] }) {
  return (
    <section className="py-10 sm:py-16 lg:py-20 bg-[#F8FAFC]">
      <div className={cn(pageContainer, "grid grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)] xl:grid-cols-[320px_minmax(0,1fr)] gap-6 lg:gap-10 items-start")}>
        {/* Stays in view beside the text, on screens tall enough to show all of it */}
        <motion.nav {...reveal} aria-label="On this page" className="hidden lg:block [@media(min-height:640px)]:sticky top-24 rounded-3xl bg-[#FFFFFF] border border-[#E2E8F0] shadow-md p-5">
          <h2 className="font-sans px-3 mb-2 text-lg font-black tracking-tight">On this page</h2>
          <ul>
            {sections.map(({ id, title }) => (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => {
                    const target = document.getElementById(id);
                    if (target) glideTo(target);
                  }}
                  className="w-full px-3 py-1.5 rounded-xl text-left text-sm font-semibold text-[#475569] hover:bg-[#F0F6FF] hover:text-[#1B69B6] transition-colors duration-300 cursor-pointer focus:outline-none focus-visible:bg-[#F0F6FF] focus-visible:text-[#1B69B6]"
                >
                  {title}
                </button>
              </li>
            ))}
          </ul>
        </motion.nav>

        <div className="rounded-2xl sm:rounded-3xl bg-[#FFFFFF] border border-[#E2E8F0] shadow-md px-5 sm:px-10 xl:px-14 py-2 sm:py-4 divide-y divide-[#E2E8F0]">
          {sections.map(({ id, title, content }) => (
            <section key={id} id={id} className="py-6 sm:py-9 scroll-mt-20">
              <h2 className="font-sans text-xl sm:text-2xl xl:text-3xl font-black tracking-tight mb-3 sm:mb-4">{title}</h2>
              <div className="max-w-3xl space-y-4 text-sm sm:text-base text-[#475569] leading-relaxed">{content}</div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
