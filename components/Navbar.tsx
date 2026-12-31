"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { Camera, DollarSign, HelpCircle, Phone, Users } from "lucide-react";
import MobileMenu, { MobileMenuEntry } from "@/components/MobileMenu";
import NavDropdown, { NavDropdownItem } from "@/components/NavDropdown";
import { siteData } from "@/data/siteData";
import { images } from "@/data/images";

const aboutUsLinks: NavDropdownItem[] = [
  { href: "/meet-the-team", title: "Meet the Team", description: "Dallas Clinical Staff", icon: Users },
  { href: "/office-tour", title: "Office Tour", description: "Virtual Tour of Facility", icon: Camera },
];

const patientLinks: NavDropdownItem[] = [
  { href: "/faqs", title: "FAQ's", description: "Appointments & Info", icon: HelpCircle },
  { href: "/financial-info", title: "Financial Info & Offers", description: "Insurance & Payment Plans", icon: DollarSign },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  // Close mobile menu on page change, including the browser's back button
  const [menuPathname, setMenuPathname] = useState(pathname);
  if (menuPathname !== pathname) {
    setMenuPathname(pathname);
    setMobileMenuOpen(false);
  }

  // While the menu is open the page behind stays still; Escape or a wider screen closes it
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => desktop.matches && setMobileMenuOpen(false);
    const closeOnEscape = (event: KeyboardEvent) => event.key === "Escape" && setMobileMenuOpen(false);
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    desktop.addEventListener("change", closeOnDesktop);
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      desktop.removeEventListener("change", closeOnDesktop);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [mobileMenuOpen]);

  // Active state helpers (highlight parent if sub-page is active)
  const isHomeActive = pathname === "/";
  const isAboutUsActive =
    pathname === "/meet-the-team" ||
    pathname === "/office-tour" ||
    pathname === "/about/team" ||
    pathname.startsWith("/doctors");
  const isServicesActive = pathname === "/services" || pathname.startsWith("/services/");
  const isPatientsActive = pathname === "/faqs" || pathname === "/financial-info";
  const isContactActive = pathname === "/contact";

  const mobileEntries: MobileMenuEntry[] = [
    { label: "Home", href: "/", active: isHomeActive },
    { label: "About Us", items: aboutUsLinks, active: isAboutUsActive },
    { label: "Services", href: "/services", active: isServicesActive },
    { label: "For Patients", items: patientLinks, active: isPatientsActive },
    { label: "Contact", href: "/contact", active: isContactActive },
  ];

  const barClass = "absolute right-0 h-[2.5px] rounded-full bg-[#1B69B6]";
  const barTransition = { duration: 0.35, ease: [0.22, 1, 0.36, 1] } as const;

  return (
    <header
      onBlur={(event) => {
        // Keyboard focus moving on to the page closes the mobile menu
        if (mobileMenuOpen && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) closeMobileMenu();
      }}
      className="fixed top-0 left-0 right-0 z-50 bg-[#FFFFFF] text-[#000000] py-3.5 px-6 md:px-12 xl:px-16 border-b border-[#E2E8F0] shadow-sm"
    >
      <div className="max-w-[1700px] mx-auto flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link href="/" onClick={closeMobileMenu} className="flex items-center shrink-0">
          <div className="relative h-11 w-48 sm:w-56 overflow-hidden">
            <Image
              src={images.logo}
              alt="Illinois Family Dentistry Logo"
              fill
              className="object-contain object-left"
              priority
            />
          </div>
        </Link>

        {/* Center Navigation Links (Desktop) */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-7 text-xs font-bold text-[#334155]">
          {/* Home Link */}
          <Link
            href="/"
            className={`transition-colors py-1 relative ${
              isHomeActive
                ? "text-[#1B69B6] font-black"
                : "hover:text-[#1B69B6] font-semibold"
            }`}
          >
            Home
          </Link>

          <NavDropdown label="About Us" active={isAboutUsActive} items={aboutUsLinks} />

          {/* Services Link */}
          <Link
            href="/services"
            className={`transition-colors py-1 flex items-center gap-1 ${
              isServicesActive
                ? "text-[#1B69B6] font-black"
                : "hover:text-[#1B69B6] font-semibold"
            }`}
          >
            <span>Services</span>
          </Link>

          <NavDropdown label="For Patients" active={isPatientsActive} items={patientLinks} />

          {/* Contact Link */}
          <Link
            href="/contact"
            className={`transition-colors py-1 ${
              isContactActive
                ? "text-[#1B69B6] font-black"
                : "hover:text-[#1B69B6] font-semibold"
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Right CTA Area: Phone & Orange Button */}
        <div className="hidden sm:flex items-center gap-5 shrink-0">
          <a
            href={`tel:${siteData.phoneRaw}`}
            className="font-bold text-[#334155] hover:text-[#1B69B6] transition-colors flex items-center gap-1.5 text-xs"
          >
            <Phone className="w-3.5 h-3.5 text-[#1B69B6]" />
            <span>469-809-1919</span>
          </a>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FF7A00] text-[#FFFFFF] text-xs font-extrabold tracking-wide hover:bg-[#1B69B6] transition-all duration-300 shadow-md hover:shadow-lg"
          >
            <span>Book Appointment</span>
          </Link>
        </div>

        {/* Menu button: the three bars turn into a cross */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
          className="lg:hidden shrink-0 w-11 h-11 -mr-1 flex items-center justify-center rounded-full bg-[#EBF3FF] cursor-pointer focus:outline-none focus-visible:bg-[#CFE2F8] transition-colors duration-300"
        >
          <span className="relative block w-5 h-4">
            <motion.span initial={false} animate={mobileMenuOpen ? { y: 6.75, rotate: 45 } : { y: 0, rotate: 0 }} transition={barTransition} className={`${barClass} top-0 w-5`} />
            <motion.span initial={false} animate={mobileMenuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }} transition={barTransition} className={`${barClass} top-[6.75px] w-3.5 origin-right`} />
            <motion.span initial={false} animate={mobileMenuOpen ? { y: -6.75, rotate: -45 } : { y: 0, rotate: 0 }} transition={barTransition} className={`${barClass} bottom-0 w-5`} />
          </span>
        </button>
      </div>

      <MotionConfig reducedMotion="user">
        <AnimatePresence>
          {mobileMenuOpen && <MobileMenu id="mobile-menu" entries={mobileEntries} onClose={closeMobileMenu} />}
        </AnimatePresence>
      </MotionConfig>
    </header>
  );
}


