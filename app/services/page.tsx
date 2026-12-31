"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { MotionConfig, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Footer from "@/components/Footer";
import PhotoHero from "@/components/PhotoHero";
import BookingBanner from "@/components/BookingBanner";
import ServiceModal from "@/components/ServiceModal";
import { servicesData, ServiceItem } from "@/data/services";
import { pageContainer, reveal } from "@/lib/pageStyles";
import { cn } from "@/lib/utils";

// Opens the matching modal when arriving via /services?service=<id>
function ServiceFromUrl({ onOpen }: { onOpen: (service: ServiceItem) => void }) {
  const serviceId = useSearchParams().get("service");

  useEffect(() => {
    const service = servicesData.find((item) => item.id === serviceId);
    if (!service) return;
    // Let the page appear first, then ease the modal in
    const timer = setTimeout(() => onOpen(service), 450);
    return () => clearTimeout(timer);
  }, [serviceId, onOpen]);

  return null;
}

export default function ServicesPage() {
  const [openService, setOpenService] = useState<ServiceItem | null>(null);

  const openModal = useCallback((service: ServiceItem) => setOpenService(service), []);

  const closeModal = useCallback(() => {
    setOpenService(null);
    // Drop ?service= so a refresh doesn't reopen the modal
    if (window.location.search) window.history.replaceState(null, "", "/services");
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen bg-[#FFFFFF] text-[#0B2545] relative">
        <Suspense fallback={null}>
          <ServiceFromUrl onOpen={openModal} />
        </Suspense>
        <PhotoHero
          image="/img/img-1.jpg"
          imageAlt="Dental treatment room with a digital X-ray on the screen"
          aspectClass="aspect-[16/10]"
          eyebrow="Full-Spectrum Family Dentistry"
          title="Our Dental Services"
          subtitle="Providing gentle, high-quality, and affordable oral healthcare for families across Dallas, Oak Cliff, Grand Prairie, and Duncanville."
          bookLabel="Schedule Visit"
        />

        <section className="pt-10 sm:pt-16 lg:pt-20">
          <div className={pageContainer}>
            <motion.div {...reveal} className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
              <h2 className="font-sans text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight">Comprehensive Preventive & Restorative Care</h2>
              <p className="font-sans text-sm sm:text-base text-[#64748B] leading-relaxed mt-2 sm:mt-3">Select any service to read the full details.</p>
            </motion.div>

            {/* On large screens the first service fills a whole row, so the other 9 line up in threes */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 xl:gap-8">
              {servicesData.map((service, index) => {
                const featured = index === 0;
                return (
                  <motion.li
                    key={service.id}
                    id={service.id}
                    {...reveal}
                    transition={{ ...reveal.transition, delay: (index % 3) * 0.08 }}
                    className={cn("scroll-mt-28", featured && "lg:col-span-3")}
                  >
                    <button
                      type="button"
                      aria-haspopup="dialog"
                      onClick={() => openModal(service)}
                      className={cn(
                        "group w-full h-full text-left flex flex-col rounded-2xl sm:rounded-3xl overflow-hidden bg-[#FFFFFF] border border-[#E2E8F0] shadow-md hover:shadow-xl hover:border-[#1B69B6]/40 transition-all duration-300 cursor-pointer focus:outline-none focus-visible:border-[#1B69B6]",
                        featured && "lg:flex-row"
                      )}
                    >
                      <span className={cn("relative block w-full overflow-hidden bg-[#EBF3FF] shrink-0 aspect-[3/2]", featured && "lg:w-1/2 lg:aspect-[16/10]")}>
                        <Image
                          src={service.image}
                          alt=""
                          fill
                          sizes={featured ? "(max-width: 640px) 100vw, 50vw" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"}
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </span>
                      <span className={cn("flex-1 flex flex-col p-5 sm:p-6 xl:p-8", featured && "lg:justify-center lg:p-12 xl:p-16")}>
                        <span
                          className={cn(
                            "block text-xl sm:text-2xl font-black tracking-tight leading-snug group-hover:text-[#1B69B6] transition-colors duration-300",
                            featured && "lg:text-3xl xl:text-4xl"
                          )}
                        >
                          {service.title}
                        </span>
                        <span className="block text-xs sm:text-sm font-bold text-[#1B69B6] mt-1">{service.subtitle}</span>
                        <span className={cn("block text-sm text-[#475569] leading-relaxed mt-3", featured && "lg:text-base lg:mt-4")}>{service.description}</span>
                        <span className={cn("inline-flex items-center gap-2 text-sm font-extrabold text-[#FF7A00] pt-4 mt-auto", featured && "lg:mt-0 lg:pt-7")}>
                          Read More
                          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </span>
                      </span>
                    </button>
                  </motion.li>
                );
              })}
            </ul>
          </div>
        </section>

        <BookingBanner
          title="Ready to Schedule Your Appointment?"
          text="Whether you need a routine cleaning, pediatric visit, or same-day emergency relief, Dr. Raj & Dr. Pham are ready to welcome your family!"
        />

        <ServiceModal service={openService} onClose={closeModal} />

        <Footer />
      </main>
    </MotionConfig>
  );
}
