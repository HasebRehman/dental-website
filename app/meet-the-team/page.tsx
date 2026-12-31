"use client";

import Image from "next/image";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import { ArrowRight, Languages } from "lucide-react";
import Footer from "@/components/Footer";
import PhotoHero from "@/components/PhotoHero";
import BookingBanner from "@/components/BookingBanner";
import { DoctorProfileData, doctorProfiles } from "@/data/doctorProfiles";
import { teamMembers } from "@/data/team";
import { pageContainer, reveal } from "@/lib/pageStyles";

const doctors: DoctorProfileData[] = Object.values(doctorProfiles);

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <motion.div {...reveal} className="max-w-2xl mb-6 sm:mb-10">
      <span className="block text-xs font-extrabold uppercase tracking-widest text-[#1B69B6] mb-1.5">{eyebrow}</span>
      <h2 className="font-sans text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight">{title}</h2>
      <p className="font-sans text-sm sm:text-base text-[#64748B] leading-relaxed mt-2 sm:mt-3">{text}</p>
    </motion.div>
  );
}

export default function MeetTheTeamPage() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen bg-[#FFFFFF] text-[#0B2545] relative">
        <PhotoHero
          image="/img/team.jpg"
          imageAlt="The Illinois Family Dentistry team in Dallas"
          aspectClass="aspect-[16/10]"
          eyebrow="Illinois Family Dentistry"
          title="Meet Our Team"
          subtitle="Behind every healthy smile is a dedicated team of passionate professionals. Get to know the friendly staff serving families across Dallas & Oak Cliff."
          bookLabel="Schedule Visit"
        />

        {/* Doctors */}
        <section className="py-10 sm:py-16 lg:py-20">
          <div className={pageContainer}>
            <SectionHeading eyebrow="Our Doctors" title="The Dentists Who Care for You" text="Read about their training, their approach, and their life outside the clinic." />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-8">
              {doctors.map((doctor) => (
                <motion.div key={doctor.href} {...reveal}>
                  <Link
                    href={doctor.href}
                    className="group h-full flex flex-col sm:flex-row rounded-2xl sm:rounded-3xl overflow-hidden bg-[#FFFFFF] border border-[#E2E8F0] shadow-md hover:shadow-xl hover:border-[#1B69B6]/40 transition-all duration-300"
                  >
                    <span className="relative block w-full aspect-[3/2] sm:aspect-auto sm:w-1/2 sm:min-h-64 overflow-hidden shrink-0">
                      <Image
                        src={doctor.image}
                        alt={doctor.imageAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </span>
                    <span className="flex flex-col justify-center p-5 sm:p-7 xl:p-8">
                      <span className="font-sans text-xl sm:text-2xl font-black tracking-tight group-hover:text-[#1B69B6] transition-colors duration-300">{doctor.name}</span>
                      <span className="text-sm font-bold text-[#1B69B6] mt-1">{doctor.facts[0].value}</span>
                      <span className="text-sm text-[#64748B] leading-relaxed mt-3">{doctor.facts[2].value}</span>
                      <span className="inline-flex items-center gap-2 text-sm font-extrabold text-[#FF7A00] mt-4 sm:mt-6">
                        View Profile
                        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                    </span>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Staff */}
        <section className="py-10 sm:py-16 lg:py-20 bg-[#F8FAFC] border-t border-[#E2E8F0]">
          <div className={pageContainer}>
            <SectionHeading
              eyebrow="Our Staff"
              title="Dedicated Dental Care Professionals"
              text="From gentle cleanings to financial guidance, our team works together to make every visit comfortable and rewarding."
            />

            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 xl:gap-8">
              {teamMembers.map((member, index) => (
                <motion.li
                  key={member.id}
                  {...reveal}
                  transition={{ ...reveal.transition, delay: (index % 3) * 0.08 }}
                  className="group flex flex-col rounded-2xl sm:rounded-3xl overflow-hidden bg-[#FFFFFF] border border-[#E2E8F0] shadow-md hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EBF3FF]">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-[center_20%] transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex-1 flex flex-col p-5 sm:p-6 xl:p-8">
                    <h3 className="font-sans text-xl sm:text-2xl font-black tracking-tight">{member.name}</h3>
                    <p className="text-xs sm:text-sm font-bold text-[#1B69B6] mt-1">{member.role}</p>
                    <p className="text-sm text-[#475569] leading-relaxed mt-3 mb-5">{member.bio}</p>
                    <p className="mt-auto pt-4 border-t border-[#E2E8F0] flex items-center gap-2 text-xs sm:text-[13px] font-semibold text-[#334155]">
                      <Languages className="w-4 h-4 text-[#FF7A00] shrink-0" />
                      {member.languages}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>
        </section>

        <BookingBanner
          title="Ready to Experience Gentle Family Care?"
          text="Dr. Raj, Dr. Pham, and our entire Dallas team are ready to welcome you and your loved ones to Illinois Family Dentistry."
        />

        <Footer />
      </main>
    </MotionConfig>
  );
}
