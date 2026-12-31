import type { Metadata } from "next";
import Footer from "@/components/Footer";
import PhotoHero from "@/components/PhotoHero";
import TermsOfService from "@/components/TermsOfService";

export const metadata: Metadata = {
  title: "Terms of Service | Illinois Family Dentistry",
  description: "The terms for using the Illinois Family Dentistry website, including appointment requests and special offers.",
  alternates: { canonical: "https://illinoisdentistrydallas.com/terms-of-service" },
};

export default function TermsOfServicePage() {
  return (
    <main className="min-h-screen bg-[#FFFFFF] text-[#0B2545] font-sans">
      <PhotoHero
        eyebrow="Last updated December 31, 2026"
        title="Terms of Service"
        subtitle="The terms that apply when you use this website, request an appointment or claim an offer."
      />
      <TermsOfService />
      <Footer />
    </main>
  );
}
