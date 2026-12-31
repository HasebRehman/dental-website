"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, Navigation, Globe, ArrowRight, LucideIcon } from "lucide-react";
import Footer from "@/components/Footer";
import DatePicker from "@/components/DatePicker";
import FormSelect from "@/components/FormSelect";
import PhotoHero from "@/components/PhotoHero";
import { siteData } from "@/data/siteData";
import { pageContainer, reveal } from "@/lib/pageStyles";
import { cn } from "@/lib/utils";

const directionsUrl =
  "https://www.google.com/maps/dir/?api=1&destination=Illinois%20Family%20Dentistry%2C%202300%20W%20Illinois%20Ave%2C%20Dallas%2C%20TX%2075224";

const officeHours = [
  { day: "Monday", time: "1:00 PM – 7:00 PM" },
  { day: "Tuesday – Friday", time: "10:00 AM – 7:00 PM" },
  { day: "Saturday", time: "10:00 AM – 2:00 PM" },
  { day: "Sunday", time: "Closed" },
];

const labelClass = "block text-sm font-bold text-[#0B2545] mb-2";
const fieldClass =
  "w-full px-4 py-3.5 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] text-sm text-[#0B2545] font-medium placeholder:text-[#64748B] transition-colors duration-300 focus:outline-none focus:border-[#1B69B6] focus:bg-[#FFFFFF]";

interface PracticeInfoItem {
  label: string;
  value: string;
  note?: string;
  icon: LucideIcon;
  href?: string;
  newTab?: boolean;
}

const practiceInfo: PracticeInfoItem[] = [
  {
    label: "Our Location",
    value: "2300 W Illinois Ave, Dallas, TX 75224",
    note: "Illinois & Hampton Plaza (Next to El Rancho Supermercado)",
    icon: MapPin,
    href: directionsUrl,
    newTab: true,
  },
  {
    label: "Phone Number",
    value: "469-809-1919",
    note: "Call or text for immediate scheduling",
    icon: Phone,
    href: `tel:${siteData.phoneRaw}`,
  },
  { label: "Email Address", value: siteData.email, icon: Mail, href: `mailto:${siteData.email}` },
  { label: "Languages Spoken", value: "English & Hablamos Español", icon: Globe },
];

export default function ContactPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "General Exam & Cleaning",
    preferredDate: "",
    preferredTime: "Morning",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-[#FFFFFF] text-[#000000] relative">
      <PhotoHero
        eyebrow="Dallas Family Dental Practice"
        title="Contact Us"
        subtitle="We are conveniently located in Dallas at Illinois & Hampton Plaza (next to El Rancho Supermercado). We look forward to welcoming your family!"
      >
        <div className="flex flex-col sm:flex-row sm:justify-center gap-3 sm:gap-4 mt-7 sm:mt-10">
          <a
            href={`tel:${siteData.phoneRaw}`}
            className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#FF7A00] text-[#FFFFFF] text-sm font-extrabold hover:bg-[#FFFFFF] hover:text-[#0B2545] transition-colors duration-300 shadow-lg"
          >
            <Phone className="w-4 h-4" />
            <span>Call 469-809-1919</span>
          </a>
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#FFFFFF]/15 border border-[#FFFFFF]/30 text-[#FFFFFF] text-sm font-extrabold hover:bg-[#FFFFFF] hover:text-[#0B2545] transition-colors duration-300"
          >
            <Navigation className="w-4 h-4" />
            <span>Get Directions</span>
          </a>
        </div>
      </PhotoHero>

      <section className="py-10 sm:py-16 lg:py-20 bg-[#F8FAFC]">
        <div className={cn(pageContainer, "grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch")}>
          {/* Practice details */}
          <motion.div {...reveal} className="lg:col-span-5 flex flex-col gap-6 lg:gap-8">
              <div className="bg-[#FFFFFF] rounded-2xl sm:rounded-3xl p-5 sm:p-8 xl:p-10 border border-[#E2E8F0] shadow-md">
                <h2 className="font-sans text-2xl sm:text-3xl font-black text-[#0B2545] tracking-tight mb-4 sm:mb-5">Practice Information</h2>

                <ul className="-mx-3 space-y-1 font-sans">
                  {practiceInfo.map((item) => {
                    const content = (
                      <>
                        <span
                          className={cn(
                            "w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#EBF3FF] text-[#1B69B6] flex items-center justify-center shrink-0 transition-colors duration-300",
                            item.href && "group-hover/row:bg-[#1B69B6] group-hover/row:text-[#FFFFFF]"
                          )}
                        >
                          <item.icon className="w-5 h-5" />
                        </span>
                        <span className="flex-1 min-w-0">
                          <span className="block text-[11px] sm:text-xs font-semibold text-[#64748B]">{item.label}</span>
                          <span
                            className={cn(
                              "block text-sm sm:text-base lg:text-sm xl:text-base font-extrabold text-[#0B2545] mt-0.5 [overflow-wrap:anywhere] transition-colors duration-300",
                              item.href && "group-hover/row:text-[#1B69B6]"
                            )}
                          >
                            {item.value}
                          </span>
                          {item.note && <span className="block text-[11px] sm:text-xs text-[#64748B] leading-relaxed mt-0.5">{item.note}</span>}
                        </span>
                        {item.href && (
                          <ArrowRight className="hidden sm:block lg:hidden xl:block w-4 h-4 shrink-0 text-[#FF7A00] opacity-0 -translate-x-2 transition-all duration-300 group-hover/row:opacity-100 group-hover/row:translate-x-0 group-focus-visible/row:opacity-100 group-focus-visible/row:translate-x-0" />
                        )}
                      </>
                    );
                    const rowClass = "flex items-center gap-3.5 sm:gap-4 p-3 rounded-2xl";

                    return (
                      <li key={item.label}>
                        {item.href ? (
                          <a
                            href={item.href}
                            {...(item.newTab && { target: "_blank", rel: "noopener noreferrer" })}
                            className={cn(rowClass, "group/row transition-colors duration-300 hover:bg-[#F0F6FF] focus:outline-none focus-visible:bg-[#F0F6FF]")}
                          >
                            {content}
                          </a>
                        ) : (
                          <div className={rowClass}>{content}</div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>

            <div className="relative overflow-hidden flex-1 flex flex-col bg-gradient-to-br from-[#1B69B6] to-[#0B2545] text-[#FFFFFF] rounded-2xl sm:rounded-3xl p-5 sm:p-8 xl:p-10 shadow-md">
              <Clock aria-hidden strokeWidth={1} className="absolute -right-14 -top-14 w-60 h-60 text-[#FFFFFF]/[0.07]" />
              <h2 className="relative font-sans text-2xl sm:text-3xl font-black tracking-tight mb-3 sm:mb-4">Office Hours</h2>
              <ul className="relative flex-1 flex flex-col font-sans text-sm sm:text-base">
                {officeHours.map(({ day, time }) => (
                  <li key={day} className="flex-1 flex items-center justify-between gap-4 py-3 border-b border-[#FFFFFF]/15 last:border-b-0">
                    <span className="font-semibold text-[#FFFFFF]/80">{day}</span>
                    <span className="font-extrabold whitespace-nowrap">{time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Appointment request form */}
          <motion.div {...reveal} className="lg:col-span-7">
            <div className="bg-[#FFFFFF] rounded-2xl sm:rounded-3xl p-5 sm:p-8 xl:p-12 border border-[#E2E8F0] shadow-md h-full flex flex-col">
              <div className="mb-6 sm:mb-8">
                <h2 className="font-sans text-2xl sm:text-3xl xl:text-4xl text-[#0B2545] font-black tracking-tight">Request an Appointment</h2>
                <p className="font-sans text-sm sm:text-base text-[#64748B] mt-2">
                  Fill out the quick form below and our staff will contact you shortly to confirm your visit.
                </p>
              </div>

              {formSubmitted ? (
                <div className="bg-[#F0F6FF] border border-[#1B69B6]/20 p-6 sm:p-8 rounded-2xl text-center my-auto">
                  <CheckCircle2 className="w-12 h-12 sm:w-16 sm:h-16 text-[#FF7A00] mx-auto mb-3" />
                  <h3 className="font-sans text-xl sm:text-2xl font-black text-[#0B2545] mb-2">
                    Appointment Request Received!
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-[#475569] leading-relaxed mb-5 font-normal">
                    Thank you, <span className="font-bold text-[#0B2545]">{formData.name}</span>! Our Dallas team will call or text you at <span className="font-bold text-[#1B69B6]">{formData.phone}</span> shortly to confirm your time.
                  </p>
                  <button
                    onClick={() => setFormSubmitted(false)}
                    className="px-5 py-2.5 rounded-full bg-[#1B69B6] text-[#FFFFFF] text-sm font-extrabold hover:bg-[#FF7A00] transition-colors duration-300 cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex-1 flex flex-col gap-4 sm:gap-5 font-sans">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label htmlFor="contact-name" className={labelClass}>
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        autoComplete="name"
                        type="text"
                        required
                        placeholder="e.g. Maria Garcia"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={fieldClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className={labelClass}>
                        Phone Number *
                      </label>
                      <input
                        id="contact-phone"
                        autoComplete="tel"
                        type="tel"
                        required
                        placeholder="e.g. (469) 809-1919"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className={fieldClass}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label htmlFor="contact-email" className={labelClass}>
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        autoComplete="email"
                        type="email"
                        placeholder="e.g. name@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={fieldClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>
                        Service Needed
                      </label>
                      <FormSelect
                        label="Service needed"
                        value={formData.service}
                        onChange={(service) => setFormData({ ...formData, service })}
                        options={[
                          { value: "General Exam & Cleaning", label: "Dental Exams & Cleanings" },
                          { value: "Children's Dentistry", label: "Children's Dentistry" },
                          { value: "Same-Day Emergency", label: "Same-Day Dental Emergency" },
                          { value: "Invisalign Aligners", label: "Invisalign® Clear Aligners" },
                          { value: "Crowns & Bridges", label: "Dental Crowns & Bridges" },
                          { value: "Teeth Whitening", label: "Teeth Whitening" },
                          { value: "Root Canal", label: "Root Canal Therapy" },
                          { value: "Dentures & Implants", label: "Missing Teeth Replacements" },
                        ]}
                        className={fieldClass}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label className={labelClass}>
                        Preferred Date
                      </label>
                      <DatePicker
                        label="Preferred date"
                        value={formData.preferredDate}
                        onChange={(preferredDate) => setFormData({ ...formData, preferredDate })}
                        className={fieldClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>
                        Preferred Time
                      </label>
                      <FormSelect
                        label="Preferred time"
                        value={formData.preferredTime}
                        onChange={(preferredTime) => setFormData({ ...formData, preferredTime })}
                        options={[
                          { value: "Morning", label: "Morning (10 AM – 12 PM)" },
                          { value: "Afternoon", label: "Afternoon (1 PM – 4 PM)" },
                          { value: "Evening", label: "Evening (4 PM – 7 PM)" },
                          { value: "Saturday", label: "Saturday (10 AM – 2 PM)" },
                        ]}
                        className={fieldClass}
                      />
                    </div>
                  </div>

                  <div className="flex-1 flex flex-col">
                    <label htmlFor="contact-message" className={labelClass}>
                      Additional Notes or Questions
                    </label>
                    <textarea
                        id="contact-message"
                      rows={3}
                      placeholder="Let us know if you have any dental pain, specific insurance questions, or preferences..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className={cn(fieldClass, "flex-1 min-h-28 resize-none")}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-full bg-[#FF7A00] text-[#FFFFFF] text-sm font-extrabold hover:bg-[#1B69B6] transition-colors duration-300 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Request Appointment</span>
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-10 sm:py-16 lg:py-20">
        <motion.div {...reveal} className={pageContainer}>
          <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-10">
            <h2 className="font-sans text-3xl sm:text-4xl xl:text-5xl font-black text-[#0B2545] tracking-tight">Find Us</h2>
            <p className="font-sans text-sm sm:text-base text-[#64748B] leading-relaxed mt-2 sm:mt-3">{siteData.address.full}</p>
          </div>
          <div className="relative h-[340px] sm:h-[440px] lg:h-[500px] rounded-2xl sm:rounded-3xl overflow-hidden border border-[#E2E8F0] shadow-md bg-[#EBF3FF]">
            <iframe
              title="Illinois Family Dentistry location map"
              src="https://maps.google.com/maps?q=Illinois%20Family%20Dentistry%2C%202300%20W%20Illinois%20Ave%2C%20Dallas%2C%20TX%2075224&z=15&hl=en&output=embed"
              className="absolute inset-0 w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </motion.div>
      </section>

      <Footer />
    </main>
  );
}
