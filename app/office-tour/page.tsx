"use client";

import { useState } from "react";
import Image from "next/image";
import { MotionConfig, motion } from "framer-motion";
import { Armchair, ArrowRight, Images, MapPin, Microscope, ScanLine, ShieldCheck, Sofa, Stethoscope } from "lucide-react";
import Footer from "@/components/Footer";
import PhotoHero from "@/components/PhotoHero";
import BookingBanner from "@/components/BookingBanner";
import ImageLightbox from "@/components/ImageLightbox";
import FilterTabs, { FilterTab } from "@/components/FilterTabs";
import { pageContainer, reveal } from "@/lib/pageStyles";
import { cn } from "@/lib/utils";

export interface TourPhoto {
  id: string;
  title: string;
  category: "reception" | "operatory" | "technology";
  description: string;
  image: string;
}

const officePhotos: TourPhoto[] = [
  {
    id: "off-1",
    title: "Main Reception & Welcome Desk",
    category: "reception",
    description: "Our warm, bilingual reception staff welcomes you with instant check-in and friendly smiles.",
    image: "/img/off-1.jpg",
  },
  {
    id: "off-2",
    title: "Patient Lounge & Refreshment Area",
    category: "reception",
    description: "Relax in our comfortable, spacious seating area designed to make children and adults feel at ease.",
    image: "/img/off-2.jpg",
  },
  {
    id: "off-3",
    title: "Advanced Operatory Suite 1",
    category: "operatory",
    description: "Ergonomic treatment chairs equipped with soft padding and overhead monitors for relaxing visits.",
    image: "/img/off-3.jpg",
  },
  {
    id: "off-4",
    title: "Digital Diagnostic X-Ray Suite",
    category: "technology",
    description: "State-of-the-art low-radiation digital imaging provides instant, crystal-clear diagnostic views.",
    image: "/img/off-4.jpg",
  },
  {
    id: "off-5",
    title: "Cosmetic & Invisalign® Suite",
    category: "operatory",
    description: "Dedicated clinical room for clear aligner simulations, teeth whitening, and cosmetic enhancements.",
    image: "/img/off-5.jpg",
  },
  {
    id: "off-6",
    title: "Hospital-Grade Sterilization Center",
    category: "technology",
    description: "Strict multi-step CDC & OSHA sterilization procedures ensuring 100% hygiene for every instrument.",
    image: "/img/off-6.jpg",
  },
  {
    id: "off-7",
    title: "Private Patient Consultation Room",
    category: "reception",
    description: "Private room for discussing treatment plans, insurance benefits, and CareCredit monthly options.",
    image: "/img/off-7.jpg",
  },
];

type PhotoFilter = "all" | TourPhoto["category"];

const categoryTabs: FilterTab<PhotoFilter>[] = [
  { value: "all", label: "All Photos", icon: Images },
  { value: "reception", label: "Reception & Lounge", icon: Sofa },
  { value: "operatory", label: "Treatment Suites", icon: Stethoscope },
  { value: "technology", label: "Technology & Hygiene", icon: Microscope },
];

const highlights = [
  { title: "Modern Reception", text: "Relaxing & Kid-Friendly", icon: Sofa },
  { title: "Low-Radiation X-Rays", text: "90% Less Radiation", icon: ScanLine },
  { title: "Sterilization Center", text: "Exceeds CDC & OSHA", icon: ShieldCheck },
  { title: "Ergonomic Chairs", text: "Overhead Entertainment", icon: Armchair },
];

export default function OfficeTourPage() {
  const [selectedCategory, setSelectedCategory] = useState<PhotoFilter>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const showAll = selectedCategory === "all";
  const filteredPhotos = officePhotos.filter((photo) => showAll || photo.category === selectedCategory);

  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen bg-[#FFFFFF] text-[#0B2545] relative">
        <PhotoHero
          eyebrow="Virtual Practice Tour"
          title="Office Tour"
          subtitle="Explore our modern, state-of-the-art dental facility in Dallas, TX. Built from the ground up for maximum patient comfort, advanced diagnostics, and hospital-grade sterilization."
          bookLabel="Schedule Visit"
        />

        {/* Highlights */}
        <section className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
          <ul className={cn(pageContainer, "grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-6 sm:gap-8 py-7 sm:py-10")}>
            {highlights.map((item) => (
              <li key={item.title} className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-4">
                <span className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#EBF3FF] text-[#1B69B6] flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5" />
                </span>
                <span>
                  <span className="block text-sm sm:text-base font-extrabold leading-snug">{item.title}</span>
                  <span className="block text-xs sm:text-[13px] text-[#64748B] mt-0.5">{item.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Gallery */}
        <section className="pt-10 sm:pt-16 lg:pt-20">
          <div className={pageContainer}>
            <motion.div {...reveal} className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
              <h2 className="font-sans text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight">Take a Look Inside</h2>
              <p className="font-sans text-sm sm:text-base text-[#64748B] leading-relaxed mt-2 sm:mt-3">Choose an area, then select any photo to see it larger.</p>
            </motion.div>

            <div className="mb-8 sm:mb-12">
              <FilterTabs label="Filter office photos" tabs={categoryTabs} value={selectedCategory} onChange={setSelectedCategory} />
            </div>

            {/* With all 7 photos the first one fills a whole row, so the rest line up evenly */}
            <ul className={cn("grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 xl:gap-8", filteredPhotos.length > 2 && "lg:grid-cols-3")}>
              {filteredPhotos.map((photo, index) => {
                const featured = showAll && index === 0;
                return (
                  <motion.li
                    key={photo.id}
                    {...reveal}
                    transition={{ ...reveal.transition, delay: (index % 3) * 0.08 }}
                    className={cn(featured && "sm:col-span-2 lg:col-span-3")}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(index)}
                      className={cn(
                        "group w-full h-full text-left flex flex-col rounded-2xl sm:rounded-3xl overflow-hidden bg-[#FFFFFF] border border-[#E2E8F0] shadow-md hover:shadow-xl hover:border-[#1B69B6]/40 transition-all duration-300 cursor-pointer focus:outline-none focus-visible:border-[#1B69B6]",
                        featured && "sm:flex-row"
                      )}
                    >
                      <span
                        className={cn(
                          "relative block w-full overflow-hidden bg-[#EBF3FF] shrink-0",
                          featured ? "aspect-[4/3] sm:w-1/2 lg:aspect-[16/10]" : "aspect-[4/3]"
                        )}
                      >
                        <Image
                          src={photo.image}
                          alt={photo.title}
                          fill
                          sizes={featured ? "(max-width: 640px) 100vw, 50vw" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"}
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </span>
                      <span className={cn("flex-1 flex flex-col p-5 sm:p-6 xl:p-8", featured && "sm:justify-center lg:p-12 xl:p-16")}>
                        <span
                          className={cn(
                            "block text-lg sm:text-xl font-black tracking-tight leading-snug group-hover:text-[#1B69B6] transition-colors duration-300",
                            featured && "lg:text-3xl xl:text-4xl"
                          )}
                        >
                          {photo.title}
                        </span>
                        <span className={cn("block text-sm text-[#475569] leading-relaxed mt-2", featured && "lg:text-base lg:mt-4")}>{photo.description}</span>
                        <span className={cn("inline-flex items-center gap-2 text-sm font-extrabold text-[#FF7A00] pt-4", featured ? "lg:pt-7" : "mt-auto")}>
                          Explore
                          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </span>
                      </span>
                    </button>
                  </motion.li>
                );
              })}
            </ul>
          </div>

          <ImageLightbox
            photos={filteredPhotos.map((photo) => ({ ...photo, alt: photo.title }))}
            index={openIndex}
            onChange={setOpenIndex}
            note={
              <span className="flex items-center gap-2 text-xs font-semibold text-[#0B2545]">
                <MapPin className="w-4 h-4 text-[#FF7A00] shrink-0" />
                2300 W Illinois Ave, Dallas, TX 75224
              </span>
            }
          />
        </section>

        <BookingBanner
          title="Ready to See Our Office in Person?"
          text="Call our Dallas clinic at 469-809-1919 or schedule your family's checkup online today!"
        />

        <Footer />
      </main>
    </MotionConfig>
  );
}
