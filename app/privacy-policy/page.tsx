import type { Metadata } from "next";
import Footer from "@/components/Footer";
import PhotoHero from "@/components/PhotoHero";
import PrivacyPolicy from "@/components/PrivacyPolicy";

export const metadata: Metadata = {
  title: "Privacy Policy | Illinois Family Dentistry",
  description: "How Illinois Family Dentistry collects, uses and shares the information you give us through this website.",
  alternates: { canonical: "https://illinoisdentistrydallas.com/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#FFFFFF] text-[#0B2545] font-sans">
      <PhotoHero
        eyebrow="Last updated December 31, 2026"
        title="Privacy Policy"
        subtitle="What information this website collects, how we use it, and the choices you have."
      />
      <PrivacyPolicy />
      <Footer />
    </main>
  );
}
