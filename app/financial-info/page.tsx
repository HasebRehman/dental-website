"use client";

import { useState } from "react";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import { ArrowRight, Baby, CheckCircle2, CreditCard, FileText, ScanLine, ShieldCheck, Siren, Sparkles } from "lucide-react";
import Footer from "@/components/Footer";
import PhotoHero from "@/components/PhotoHero";
import BookingBanner from "@/components/BookingBanner";
import Accordion, { AccordionItem } from "@/components/Accordion";
import { siteData } from "@/data/siteData";
import { pageContainer, reveal } from "@/lib/pageStyles";

const paymentOptions = [
  {
    title: "PPO Dental Insurance",
    text: "We accept most major preferred provider (PPO) dental insurance plans. Our experienced team files all insurance claims directly on your behalf to maximize your coverage and minimize out-of-pocket expenses.",
    points: ["Files claims directly on your behalf", "Free insurance benefits verification", "Maximizes your annual coverage"],
    action: "Verify My Insurance",
    icon: ShieldCheck,
  },
  {
    title: "Medicaid & CHIP",
    text: "We are proud to accept Texas Medicaid and CHIP coverage for eligible children and teenagers under 21. Every child deserves a healthy, bright smile with zero financial barrier.",
    points: ["Comprehensive kid-friendly cleanings", "Cavity prevention & sealants", "Warm, gentle pediatric environment"],
    action: "Book Kid Checkup",
    icon: Baby,
  },
  {
    title: "CareCredit® Financing",
    text: "Don't let out-of-pocket costs delay necessary dental treatment. CareCredit® offers flexible monthly payment plans with low interest and 0% promotional APR options.",
    points: ["0% promotional interest plans", "Quick & simple online application", "Covers cosmetic, Invisalign & crowns"],
    action: "Apply for CareCredit",
    icon: CreditCard,
  },
];

const specialOffers = [
  {
    id: "offer-49",
    price: "$49",
    title: "Complete Exam & X-Rays",
    subtitle: "For new patients",
    icon: ScanLine,
    audience: "New Patient Special",
    disclaimer: "*New patients only. Cannot be combined with any other offer or insurance. Limited time offer, call for more details.",
  },
  {
    id: "offer-free",
    price: "Free",
    title: "Teeth Whitening",
    subtitle: "After completed treatment",
    icon: Sparkles,
    audience: "Smile Special",
    disclaimer: "*Upon completing recommended treatment and healthy mouth. Limited time offer, call for more details.",
  },
  {
    id: "offer-25",
    price: "$25",
    title: "Emergency Exam",
    subtitle: "For new patients",
    icon: Siren,
    audience: "Emergency Special",
    disclaimer: "*New patients only. Cannot be combined with any other offer or insurance. Limited time offer, call for more details.",
  },
];

const financialQuestions: AccordionItem[] = [
  {
    id: "fq-1",
    question: "How does dental insurance work at Illinois Family Dentistry?",
    answer:
      "We accept most major PPO dental insurance plans. Our team will verify your benefits prior to treatment and file all claims on your behalf. We aim to maximize your annual coverage so you get the most out of your dental insurance.",
  },
  {
    id: "fq-2",
    question: "What if I do not have dental insurance?",
    answer:
      "No insurance? No problem! We offer affordable cash-pay pricing, special new patient discount offers ($49 Complete Exam & X-Rays), and 0% promotional interest financing through CareCredit® so quality care is always accessible.",
  },
  {
    id: "fq-3",
    question: "Do you accept Medicaid and CHIP for children?",
    answer:
      "Yes! We accept Texas Medicaid and CHIP coverage for eligible children and teenagers under 21 years of age. We are committed to keeping pediatric cleanings, checkups, and cavity care accessible for Dallas families.",
  },
  {
    id: "fq-4",
    question: "How do I apply for CareCredit® financing?",
    answer:
      "Applying for CareCredit® takes less than 2 minutes online or at our reception desk. It provides instant approval for low monthly payment arrangements with 0% interest options for out-of-pocket procedures.",
  },
];

function SectionHeading({ title, text }: { title: string; text: string }) {
  return (
    <motion.div {...reveal} className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
      <h2 className="font-sans text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight">{title}</h2>
      <p className="font-sans text-sm sm:text-base text-[#64748B] leading-relaxed mt-2 sm:mt-3">{text}</p>
    </motion.div>
  );
}

export default function FinancialInfoPage() {
  const [openId, setOpenId] = useState<string | null>("fq-1");

  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen bg-[#FFFFFF] text-[#0B2545] relative">
        <PhotoHero
          eyebrow="Transparent Pricing & Payment Options"
          title="Financial Info & Special Offers"
          subtitle="At Illinois Family Dentistry, high-quality healthcare comes with zero hidden fees. We accept PPO insurances, Medicaid/CHIP for kids, and offer flexible CareCredit financing."
          bookLabel="Schedule Visit"
        />

        {/* Ways to pay */}
        <section className="py-10 sm:py-16 lg:py-20">
          <div className={pageContainer}>
            <SectionHeading title="Ways to Pay" text="Insurance, Medicaid/CHIP or monthly payments: choose what works for your family." />
            <ul className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 xl:gap-8">
              {paymentOptions.map((option, index) => (
                <motion.li
                  key={option.title}
                  {...reveal}
                  transition={{ ...reveal.transition, delay: index * 0.08 }}
                  className="flex flex-col rounded-2xl sm:rounded-3xl bg-[#FFFFFF] border border-[#E2E8F0] shadow-md hover:shadow-xl hover:border-[#1B69B6]/40 transition-[border-color,box-shadow] duration-300 p-5 sm:p-8 lg:p-6 xl:p-10"
                >
                  <span className="w-14 h-14 rounded-2xl bg-[#EBF3FF] text-[#1B69B6] flex items-center justify-center">
                    <option.icon className="w-6 h-6" />
                  </span>
                  <h3 className="font-sans text-xl sm:text-2xl font-black tracking-tight mt-5">{option.title}</h3>
                  <p className="text-sm sm:text-base lg:text-sm xl:text-base text-[#475569] leading-relaxed mt-2">{option.text}</p>
                  <ul className="space-y-2.5 mt-5 pt-5 mb-6 sm:mb-8 border-t border-[#E2E8F0]">
                    {option.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm font-bold text-[#334155]">
                        <CheckCircle2 className="w-4 h-4 mt-0.5 text-[#FF7A00] shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className="mt-auto inline-flex items-center justify-center px-6 py-4 rounded-full bg-[#1B69B6] text-[#FFFFFF] text-sm font-extrabold hover:bg-[#FF7A00] transition-colors duration-300"
                  >
                    {option.action}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </div>
        </section>

        {/* Offers */}
        <section className="py-10 sm:py-16 lg:py-20 bg-[#F0F6FF]">
          <div className={pageContainer}>
            <SectionHeading title="Special Offers" text="Take advantage of our special dental offers for new patients and families in Dallas." />
            <ul className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 xl:gap-8">
              {specialOffers.map((offer, index) => (
                <motion.li
                  key={offer.id}
                  {...reveal}
                  transition={{ ...reveal.transition, delay: index * 0.08 }}
                  className="flex flex-col rounded-3xl bg-[#FFFFFF] border border-[#E2E8F0] shadow-md hover:shadow-xl transition-shadow duration-300 p-3"
                >
                  <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1B69B6] to-[#0B2545] text-[#FFFFFF] p-5 sm:p-7">
                    <offer.icon aria-hidden strokeWidth={1} className="absolute -right-6 -bottom-8 w-40 h-40 sm:w-48 sm:h-48 text-[#FFFFFF]/10" />
                    <div className="relative flex items-center justify-between gap-4">
                      <span className="text-sm sm:text-base font-bold text-[#93C5FD]">{offer.audience}</span>
                      <span className="shrink-0 w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#FFFFFF]/15 flex items-center justify-center">
                        <offer.icon className="w-5 h-5" />
                      </span>
                    </div>
                    <span className="relative block font-sans text-6xl sm:text-7xl xl:text-8xl font-black tracking-tight leading-none mt-8 sm:mt-12">{offer.price}</span>
                  </div>
                  <div className="flex-1 flex flex-col p-4 pt-5 sm:p-6 xl:p-7">
                    <h3 className="font-sans text-xl sm:text-2xl lg:text-lg xl:text-2xl font-black tracking-tight text-balance">{offer.title}</h3>
                    <p className="text-sm sm:text-base font-bold text-[#1B69B6] mt-1">{offer.subtitle}</p>
                    <p className="text-[13px] sm:text-sm text-[#64748B] leading-relaxed mt-3 mb-6">{offer.disclaimer}</p>
                    <Link
                      href="/contact"
                      className="group mt-auto inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-[#FF7A00] text-[#FFFFFF] text-sm font-extrabold hover:bg-[#1B69B6] transition-colors duration-300"
                    >
                      Claim {offer.price} Offer
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>
        </section>

        {/* Questions */}
        <section className="pt-10 sm:pt-16 lg:pt-20">
          <div className={`${pageContainer} grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-12 items-start`}>
            <motion.div {...reveal}>
              <h2 className="font-sans text-2xl sm:text-4xl xl:text-5xl font-black tracking-tight">Financial Questions & Answers</h2>
              <p className="text-sm sm:text-base text-[#64748B] leading-relaxed mt-2 sm:mt-3">How insurance, Medicaid and monthly payments work at our office.</p>
              <Link href="/faqs" className="group mt-4 inline-flex items-center gap-2 text-sm font-extrabold text-[#FF7A00] hover:text-[#1B69B6] transition-colors duration-300">
                See all questions
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>
            <motion.div {...reveal} className="lg:col-span-2">
              <Accordion items={financialQuestions} openId={openId} onChange={setOpenId} />
            </motion.div>
          </div>
        </section>

        {/* Patient forms */}
        <section id="pdf-forms" className="pt-10 sm:pt-16 lg:pt-20 scroll-mt-14">
          <div className={pageContainer}>
            <motion.div
              {...reveal}
              className="rounded-2xl sm:rounded-3xl bg-[#F0F6FF] border border-[#DCE9F8] p-6 sm:p-10 xl:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-12"
            >
              <div className="max-w-2xl">
                <h2 className="font-sans text-2xl sm:text-3xl xl:text-4xl font-black tracking-tight">Save Time During Your First Visit</h2>
                <p className="text-sm sm:text-base text-[#475569] leading-relaxed mt-2 sm:mt-3">
                  Print and fill out your patient registration paperwork ahead of time for a fast, effortless check-in process.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                {[
                  { label: "English Form (PDF)", href: siteData.pdfForms.english },
                  { label: "Forma Español (PDF)", href: siteData.pdfForms.spanish },
                ].map((form) => (
                  <a
                    key={form.href}
                    href={form.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-[#FFFFFF] border border-[#CBD5E1] text-sm font-extrabold whitespace-nowrap hover:border-[#1B69B6] hover:text-[#1B69B6] transition-colors duration-300"
                  >
                    <FileText className="w-4 h-4 text-[#FF7A00]" />
                    {form.label}
                  </a>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        <BookingBanner
          title="Questions About Your Insurance or Payment?"
          text="Call our Dallas office today at 469-809-1919. Our friendly team is happy to assist you with insurance claims, payment plans, and scheduling!"
        />

        <Footer />
      </main>
    </MotionConfig>
  );
}
