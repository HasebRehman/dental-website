"use client";

import Link from "next/link";
import LegalSections, { bullets, contactDetails, linkClass, phoneLink, type LegalSection } from "@/components/LegalSections";
import { siteData } from "@/data/siteData";

const sections: LegalSection[] = [
  {
    id: "agreement",
    title: "Using this website",
    content: (
      <p>
        These terms apply to your use of the {siteData.name} website. By using it, you agree to them. If you do not agree, please do not use the website; you
        are always welcome to call us at {phoneLink} instead.
      </p>
    ),
  },
  {
    id: "not-medical-advice",
    title: "Not dental or medical advice",
    content: (
      <p>
        The information on this website is general and is not a diagnosis or treatment advice. Using the website or sending a request does not make you our
        patient. Always speak with a dentist about your own situation.
      </p>
    ),
  },
  {
    id: "emergencies",
    title: "Emergencies",
    content: (
      <p>
        Do not use the online form for an emergency. For urgent dental problems during office hours, call us at {phoneLink}. If you have trouble breathing or
        swallowing, heavy bleeding or a serious injury, call 911 or go to the nearest emergency room.
      </p>
    ),
  },
  {
    id: "appointments",
    title: "Appointment requests",
    content: (
      <>
        <p>The online form sends a request, not a confirmed booking. Your appointment is set only once our team confirms the date and time with you.</p>
        <p>Please give accurate contact details so we can reach you, and call us as early as you can if you need to change or cancel.</p>
      </>
    ),
  },
  {
    id: "offers",
    title: "Special offers",
    content: (
      <>
        <p>Each offer has its own conditions, shown beside it on our{" "}
          <Link href="/financial-info" className={linkClass}>
            Financial Info
          </Link>{" "}
          page. In general:
        </p>
        {bullets([
          "Offers are for a limited time and may change or end",
          "Some offers are for new patients only",
          "Some offers cannot be combined with other offers or insurance",
        ])}
        <p>Please call us to check an offer before your visit.</p>
      </>
    ),
  },
  {
    id: "insurance",
    title: "Insurance and payment",
    content: (
      <p>
        Insurance and financing details on this website are general. What your plan covers is decided by your insurer, and financing is subject to the
        lender&rsquo;s approval and terms. Ask our team for the cost of your own treatment before it begins.
      </p>
    ),
  },
  {
    id: "results",
    title: "Treatment results",
    content: <p>Every patient is different. Photos, reviews and descriptions of treatments on this website do not guarantee a particular result.</p>,
  },
  {
    id: "content",
    title: "Website content",
    content: (
      <p>
        The text, photos, logo and design of this website belong to {siteData.name} or are used with permission. You may view and print pages for your own
        personal use. Please ask us before using them for anything else.
      </p>
    ),
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    content: (
      <>
        <p>When using this website, please do not:</p>
        {bullets(["Send false information or requests for someone else without their permission", "Try to damage, overload or break into the website", "Use it for anything unlawful"])}
      </>
    ),
  },
  {
    id: "other-websites",
    title: "Other websites",
    content: <p>This website links to and shows content from other companies, such as Google Maps. We do not control those services and are not responsible for them.</p>,
  },
  {
    id: "liability",
    title: "Our responsibility",
    content: (
      <p>
        We try to keep this website accurate and available, but we provide it &ldquo;as is&rdquo; and cannot promise it will always be complete, current or free
        of errors. To the extent the law allows, we are not liable for losses that come from using the website. Nothing here limits your rights as a patient or
        any responsibility that cannot be limited by law.
      </p>
    ),
  },
  {
    id: "privacy",
    title: "Privacy",
    content: (
      <p>
        Our{" "}
        <Link href="/privacy-policy" className={linkClass}>
          Privacy Policy
        </Link>{" "}
        explains how we handle the information you send through this website.
      </p>
    ),
  },
  {
    id: "law-and-changes",
    title: "Governing law and changes",
    content: (
      <p>
        These terms are governed by the laws of the State of Texas. We may update them from time to time; the date at the top of the page shows the latest
        version.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    content: (
      <>
        <p>For any question about these terms, contact us:</p>
        {contactDetails}
      </>
    ),
  },
];

export default function TermsOfService() {
  return <LegalSections sections={sections} />;
}
