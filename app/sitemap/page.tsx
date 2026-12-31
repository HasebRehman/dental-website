import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, HeartHandshake, Mail, Stethoscope, Users, type LucideIcon } from "lucide-react";
import Footer from "@/components/Footer";
import PhotoHero from "@/components/PhotoHero";
import { servicesData } from "@/data/services";
import { pageContainer } from "@/lib/pageStyles";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Sitemap | Illinois Family Dentistry",
  description: "Every page of the Illinois Family Dentistry website in one place.",
  alternates: { canonical: "https://illinoisdentistrydallas.com/sitemap" },
};

interface PageGroup {
  title: string;
  icon: LucideIcon;
  links: { href: string; label: string }[];
  /** Takes the full width, with its links in columns */
  wide?: boolean;
}

const groups: PageGroup[] = [
  {
    title: "About Us",
    icon: Users,
    links: [
      { href: "/", label: "Home" },
      { href: "/meet-the-team", label: "Meet the Team" },
      { href: "/doctors/dr-rajvir-singh", label: "Dr. Rajvir Singh" },
      { href: "/doctors/dr-tiffany-pham", label: "Dr. Tiffany Pham" },
      { href: "/office-tour", label: "Office Tour" },
    ],
  },
  {
    title: "For Patients",
    icon: HeartHandshake,
    links: [
      { href: "/faqs", label: "FAQs" },
      { href: "/financial-info", label: "Financial Info & Special Offers" },
      { href: "/financial-info#pdf-forms", label: "New Patient Forms" },
    ],
  },
  {
    title: "Contact & Policies",
    icon: Mail,
    links: [
      { href: "/contact", label: "Contact & Appointments" },
      { href: "/privacy-policy", label: "Privacy Policy" },
      { href: "/terms-of-service", label: "Terms of Service" },
    ],
  },
  {
    title: "Services",
    icon: Stethoscope,
    wide: true,
    links: [
      { href: "/services", label: "All Services" },
      ...servicesData.map(({ id, title }) => ({ href: `/services?service=${id}`, label: title })),
    ],
  },
];

export default function SitemapPage() {
  return (
    <main className="min-h-screen bg-[#FFFFFF] text-[#0B2545] font-sans">
      <PhotoHero eyebrow="Illinois Family Dentistry" title="Sitemap" subtitle="Every page of our website in one place." />

      <section className="py-10 sm:py-16 lg:py-20 bg-[#F8FAFC]">
        <div className={cn(pageContainer, "grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8")}>
          {groups.map(({ title, icon: Icon, links, wide }) => (
            <nav
              key={title}
              aria-label={title}
              className={cn("rounded-2xl sm:rounded-3xl bg-[#FFFFFF] border border-[#E2E8F0] shadow-md p-5 sm:p-8", wide && "lg:col-span-3")}
            >
              <div className="flex items-center gap-4 mb-4 sm:mb-5">
                <span className="shrink-0 w-12 h-12 rounded-2xl bg-[#EBF3FF] text-[#1B69B6] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </span>
                <h2 className="font-sans text-xl sm:text-2xl font-black tracking-tight">{title}</h2>
              </div>
              <ul className={cn("-mx-3", wide && "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8")}>
                {links.map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="group flex items-center justify-between gap-3 px-3 py-3 rounded-xl text-sm sm:text-base font-semibold text-[#475569] hover:bg-[#F0F6FF] hover:text-[#1B69B6] transition-colors duration-300 focus:outline-none focus-visible:bg-[#F0F6FF] focus-visible:text-[#1B69B6]"
                    >
                      <span>{label}</span>
                      <ArrowRight className="w-4 h-4 shrink-0 text-[#FF7A00] opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
