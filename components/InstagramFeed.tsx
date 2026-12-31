"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Maximize2 } from "lucide-react";
import ImageLightbox from "@/components/ImageLightbox";

const galleryPhotos = [
  { id: "1", image: "/img/off-1.jpg", alt: "Reception and waiting area" },
  { id: "2", image: "/img/off-2.jpg", alt: "Waiting room with kids' play table" },
  { id: "3", image: "/img/off-3.jpg", alt: "Hallway with the Illinois Family Dentistry glass sign" },
  { id: "4", image: "/img/off-4.jpg", alt: "Green wall with neon tooth sign" },
  { id: "5", image: "/img/off-5.jpg", alt: "Patient restroom" },
  { id: "6", image: "/img/off-6.jpg", alt: "Dental treatment room" },
];

export default function InstagramFeed() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="gallery" className="py-10 md:py-28 bg-[#FFFFFF] text-[#000000] border-t border-[#E2E8F0]">
      <div className="max-w-[1700px] mx-auto px-6 md:px-12 xl:px-16 2xl:px-20">
        {/* Top Header Row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#1B69B6] block mb-1">
              FOLLOW OUR
            </span>
            <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-black text-[#0B2545] tracking-tight">
              DALLAS SMILES
            </h2>
            <p className="font-sans text-xs sm:text-sm text-[#64748B] mt-1 font-normal">
              See real smiles from real patients.
            </p>
          </div>

          <Link
            href="/office-tour"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FFFFFF] border border-[#1B69B6] text-[#1B69B6] text-xs font-extrabold tracking-wide hover:bg-[#1B69B6] hover:text-[#FFFFFF] transition-colors shadow-xs shrink-0"
          >
            <span>View Smile Gallery</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 6 Square Photos Grid in 1 Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {galleryPhotos.map((photo, index) => (
            <motion.button
              key={photo.id}
              type="button"
              aria-label={`View photo: ${photo.alt}`}
              onClick={() => setOpenIndex(index)}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="relative aspect-square rounded-2xl overflow-hidden group shadow-xs border border-[#E2E8F0] cursor-pointer"
            >
              <Image
                src={photo.image}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 17vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-[#1B69B6]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-[#FFFFFF]">
                <Maximize2 className="w-6 h-6" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <ImageLightbox photos={galleryPhotos} index={openIndex} onChange={setOpenIndex} />
    </section>
  );
}
