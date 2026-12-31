"use client";

import { useRef, useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import { Calendar, Clock, Mail, Phone, Search, Stethoscope, X } from "lucide-react";
import Footer from "@/components/Footer";
import PhotoHero from "@/components/PhotoHero";
import BookingBanner from "@/components/BookingBanner";
import Accordion from "@/components/Accordion";
import FilterTabs, { FilterTab } from "@/components/FilterTabs";
import { FAQItem, faqsData } from "@/data/faqs";
import { siteData } from "@/data/siteData";
import { pageContainer, reveal } from "@/lib/pageStyles";
import { glideTo } from "@/lib/smoothScroll";

type FaqTab = FAQItem["category"];

const faqTabs: FilterTab<FaqTab>[] = [
  { value: "appointments", label: "Appointments", icon: Calendar },
  { value: "treatments", label: "Treatments", icon: Stethoscope },
];

const firstIn = (tab: FaqTab) => faqsData.find((faq) => faq.category === tab)?.id ?? null;

export default function FAQsPage() {
  const [activeTab, setActiveTab] = useState<FaqTab>("appointments");
  const [openId, setOpenId] = useState<string | null>(firstIn("appointments"));
  const [searchQuery, setSearchQuery] = useState("");
  const answersRef = useRef<HTMLElement>(null);

  // A search looks through both topics; without one, the selected tab is shown
  const query = searchQuery.trim().toLowerCase();
  const visibleFaqs = faqsData.filter((faq) => {
    if (!query) return faq.category === activeTab;
    const text = `${faq.question} ${faq.answer} ${faq.keywords ?? ""}`.toLowerCase();
    return query.split(/\s+/).every((word) => text.includes(word));
  });

  const goToAnswers = () => {
    if (answersRef.current) glideTo(answersRef.current);
  };

  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen bg-[#FFFFFF] text-[#0B2545] relative">
        <PhotoHero
          eyebrow="Patient Help Center"
          title="Frequently Asked Questions"
          subtitle="Have questions about your upcoming visit, insurance coverage, or specific dental procedures? Find clear answers below."
        >
          <form
            role="search"
            onSubmit={(event) => {
              event.preventDefault();
              if (query) setOpenId(visibleFaqs[0]?.id ?? null);
              goToAnswers();
            }}
            className="relative w-full max-w-2xl mx-auto mt-7 sm:mt-10"
          >
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#1B69B6] pointer-events-none" />
            <input
              type="text"
              aria-label="Search questions"
              placeholder="Try insurance, root canal, kids"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              className="w-full h-14 sm:h-16 pl-13 pr-28 sm:pr-32 rounded-full bg-[#FFFFFF] text-[#0B2545] text-sm sm:text-base font-semibold placeholder-[#64748B] shadow-xl border border-transparent focus:outline-none focus:border-[#FF7A00] transition-colors duration-300"
            />
            <button
              type="submit"
              className="absolute right-1.5 sm:right-2 top-1/2 -translate-y-1/2 h-11 sm:h-12 px-5 sm:px-7 rounded-full bg-[#FF7A00] text-[#FFFFFF] text-sm font-extrabold hover:bg-[#0B2545] transition-colors duration-300 cursor-pointer focus:outline-none focus-visible:bg-[#0B2545]"
            >
              Search
            </button>
          </form>
        </PhotoHero>

        <section ref={answersRef} className="pt-10 sm:pt-16 lg:pt-20 pb-10 sm:pb-16 lg:pb-20 bg-[#F8FAFC] border-b border-[#E2E8F0] scroll-mt-14">
          <div className={pageContainer}>
            <div className="min-h-14 lg:min-h-[62px] flex items-center justify-center mb-8 sm:mb-12">
              {query ? (
                <p className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-base sm:text-xl font-extrabold">
                  <span className="[overflow-wrap:anywhere]">Answers about &ldquo;{searchQuery.trim()}&rdquo;</span>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setOpenId(firstIn(activeTab));
                    }}
                    className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-[#EBF3FF] text-[#1B69B6] text-sm font-bold hover:bg-[#1B69B6] hover:text-[#FFFFFF] transition-colors duration-300 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                    Clear search
                  </button>
                </p>
              ) : (
                <FilterTabs
                  label="Question topics"
                  tabs={faqTabs}
                  value={activeTab}
                  onChange={(tab) => {
                    setActiveTab(tab);
                    setOpenId(firstIn(tab));
                  }}
                />
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 xl:gap-12 items-start">
              <motion.div {...reveal} className="lg:col-span-2">
                {visibleFaqs.length > 0 ? (
                  <Accordion items={visibleFaqs} openId={openId} onChange={setOpenId} />
                ) : (
                  <div className="rounded-2xl sm:rounded-3xl bg-[#FFFFFF] border border-[#E2E8F0] shadow-sm p-8 sm:p-14 text-center">
                    <h3 className="font-sans text-lg sm:text-2xl font-black tracking-tight">No matching questions found</h3>
                    <p className="text-sm sm:text-base text-[#64748B] leading-relaxed mt-2">
                      Try searching with different terms or call our office at 469-809-1919 for immediate help.
                    </p>
                  </div>
                )}
              </motion.div>

              {/* Stays in view beside the questions, on screens tall enough to show all of it */}
              <motion.aside {...reveal} className="lg:[@media(min-height:640px)]:sticky top-24 rounded-2xl sm:rounded-3xl bg-[#FFFFFF] border border-[#E2E8F0] shadow-md p-5 sm:p-7 xl:p-8">
                <h2 className="font-sans text-xl sm:text-2xl font-black tracking-tight">Still have a question?</h2>
                <p className="text-sm text-[#64748B] leading-relaxed mt-1.5">Our friendly Dallas team is happy to help.</p>

                <a
                  href={`tel:${siteData.phoneRaw}`}
                  className="mt-5 flex items-center justify-center gap-2.5 px-5 py-4 rounded-full bg-[#1B69B6] text-[#FFFFFF] text-sm font-extrabold hover:bg-[#FF7A00] transition-colors duration-300"
                >
                  <Phone className="w-4 h-4" />
                  Call 469-809-1919
                </a>
                <a
                  href={`mailto:${siteData.email}`}
                  className="mt-2.5 flex items-center justify-center gap-2.5 px-5 py-4 rounded-full border border-[#CBD5E1] text-sm font-extrabold hover:border-[#1B69B6] hover:text-[#1B69B6] transition-colors duration-300"
                >
                  <Mail className="w-4 h-4" />
                  Email Us
                </a>

                <h3 className="flex items-center gap-2 font-sans text-base font-extrabold mt-6 pt-6 border-t border-[#E2E8F0]">
                  <Clock className="w-4 h-4 text-[#FF7A00]" />
                  Office Hours
                </h3>
                <dl className="mt-3 space-y-2 text-sm">
                  {siteData.hours.map((item) => (
                    <div key={item.day} className="flex justify-between gap-4">
                      <dt className="text-[#64748B]">{item.day}</dt>
                      <dd className="font-bold whitespace-nowrap">{item.time}</dd>
                    </div>
                  ))}
                </dl>
              </motion.aside>
            </div>
          </div>
        </section>

        <BookingBanner
          title="Contact Our Friendly Dallas Team Today"
          text="Dr. Raj and Dr. Pham are happy to answer any questions about your family care, insurance benefits, or dental treatments."
        />

        <Footer />
      </main>
    </MotionConfig>
  );
}
