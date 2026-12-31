"use client";

import Image from "next/image";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Footer from "@/components/Footer";
import PhotoHero from "@/components/PhotoHero";
import BookingBanner from "@/components/BookingBanner";
import { DoctorId, DoctorProfileData, doctorProfiles } from "@/data/doctorProfiles";
import { pageContainer as container, reveal } from "@/lib/pageStyles";

const sideCard = "bg-[#FFFFFF] rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-[#E2E8F0] shadow-md";

export default function DoctorProfile({ id }: { id: DoctorId }) {
  const doctor: DoctorProfileData = doctorProfiles[id];
  const colleagues: DoctorProfileData[] = Object.values(doctorProfiles).filter((other) => other.href !== doctor.href);

  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen bg-[#FFFFFF] text-[#0B2545] relative">
        <PhotoHero
          image={doctor.image}
          imageAlt={doctor.imageAlt}
          eyebrow="Dallas Family Dentist"
          title={doctor.name}
          subtitle={doctor.tagline}
          bookLabel={`Book Visit with ${doctor.shortName}`}
        >
          <blockquote className="border-l-2 border-[#FF7A00] pl-4 sm:pl-5 mt-6 sm:mt-8 max-w-xl text-base sm:text-xl italic leading-relaxed text-[#FFFFFF]">
            &ldquo;{doctor.quote}&rdquo;
          </blockquote>
        </PhotoHero>

        {/* Story and details */}
        <section className="py-10 sm:py-16 lg:py-24 bg-[#F8FAFC]">
          <div className={`${container} grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-start`}>
            <div className="lg:col-span-8 space-y-5 sm:space-y-6">
              {doctor.story.map((part) => (
                <motion.article
                  key={part.title}
                  {...reveal}
                  className="bg-[#FFFFFF] rounded-2xl sm:rounded-3xl p-6 sm:p-8 xl:p-10 border border-[#E2E8F0] shadow-md flex flex-col sm:flex-row gap-4 sm:gap-6"
                >
                  <span className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#EBF3FF] text-[#1B69B6] flex items-center justify-center shrink-0">
                    <part.icon className="w-6 h-6" />
                  </span>
                  <div>
                    <h2 className="font-sans text-xl sm:text-2xl xl:text-3xl font-black tracking-tight">{part.title}</h2>
                    <p className="font-sans text-sm sm:text-base text-[#475569] leading-relaxed sm:leading-loose mt-2 sm:mt-3">{part.text}</p>
                    {part.tags && (
                      <ul className="flex flex-wrap gap-2 mt-4 sm:mt-5">
                        {part.tags.map((tag) => (
                          <li key={tag} className="px-3.5 py-1.5 rounded-full bg-[#EBF3FF] text-[#1B69B6] text-xs sm:text-[13px] font-bold">
                            {tag}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </motion.article>
              ))}
            </div>

            <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-5 sm:space-y-6">
              <motion.div {...reveal} className={sideCard}>
                <h2 className="font-sans text-lg sm:text-xl font-black tracking-tight">At a Glance</h2>
                <dl className="mt-3 divide-y divide-[#E2E8F0]">
                  {doctor.facts.map((fact) => (
                    <div key={fact.label} className="py-3 last:pb-0">
                      <dt className="text-xs font-semibold text-[#64748B]">{fact.label}</dt>
                      <dd className="text-sm sm:text-[15px] font-bold mt-0.5">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </motion.div>

              {doctor.memberships && (
                <motion.div {...reveal} className={sideCard}>
                  <h2 className="font-sans text-lg sm:text-xl font-black tracking-tight">Active Member Of</h2>
                  <ul className="space-y-3 mt-4">
                    {doctor.memberships.map((membership) => (
                      <li key={membership} className="flex items-start gap-3 text-sm sm:text-[15px] font-bold">
                        <CheckCircle2 className="w-5 h-5 text-[#FF7A00] shrink-0" />
                        <span>{membership}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}

              {colleagues.map((other) => (
                <motion.div key={other.href} {...reveal}>
                  <Link
                    href={other.href}
                    className="group flex items-center gap-4 bg-[#FFFFFF] rounded-2xl sm:rounded-3xl p-4 border border-[#E2E8F0] shadow-md hover:border-[#1B69B6]/40 hover:shadow-lg transition-all duration-300"
                  >
                    <span className="relative w-24 h-[72px] rounded-xl overflow-hidden shrink-0">
                      <Image src={other.image} alt="" fill sizes="96px" className="object-cover" />
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className="block text-xs font-semibold text-[#64748B]">Also meet</span>
                      <span className="block text-sm sm:text-base font-extrabold group-hover:text-[#1B69B6] transition-colors duration-300">{other.name}</span>
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#FF7A00] shrink-0 mr-2 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </motion.div>
              ))}
            </aside>
          </div>
        </section>

        <BookingBanner title={`Schedule Your Visit with ${doctor.shortName}`} text={doctor.invitation} />

        <Footer />
      </main>
    </MotionConfig>
  );
}
