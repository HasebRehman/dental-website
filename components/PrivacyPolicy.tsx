"use client";

import LegalSections, { bullets, contactDetails, emailLink, phoneLink, type LegalSection } from "@/components/LegalSections";
import { siteData } from "@/data/siteData";

const sections: LegalSection[] = [
  {
    id: "overview",
    title: "Overview",
    content: (
      <p>
        This policy explains how {siteData.name}{" "}(&ldquo;we&rdquo;, &ldquo;us&rdquo;) handles information collected through this website. It does not cover
        your dental records, which are described under &ldquo;Patient health information&rdquo; below.
      </p>
    ),
  },
  {
    id: "information-we-collect",
    title: "Information we collect",
    content: (
      <>
        <p>When you request an appointment, we ask for the details needed to arrange it:</p>
        {bullets([
          "Your name and phone number",
          "Your email address, if you choose to give it",
          "The service you need and your preferred date and time",
          "Anything you write in the notes",
        ])}
        <p>Please keep the notes brief and leave out sensitive medical details. You can share those with us by phone or at your visit.</p>
        <p>Like most websites, our hosting provider may also record basic technical details, such as your IP address, browser type and the pages you open.</p>
      </>
    ),
  },
  {
    id: "how-we-use-it",
    title: "How we use your information",
    content: (
      <>
        <p>We use the information you give us to:</p>
        {bullets(["Call, text or email you about your appointment request", "Schedule and prepare for your visit", "Answer your questions", "Keep this website working and secure"])}
      </>
    ),
  },
  {
    id: "sharing",
    title: "When we share information",
    content: (
      <>
        <p>We do not sell your personal information. We share it only:</p>
        {bullets(["With companies that help us run this website and our office, for that purpose only", "When the law requires it", "When you ask us to or give us permission"])}
      </>
    ),
  },
  {
    id: "health-information",
    title: "Patient health information",
    content: (
      <p>
        Health information we hold about you as a patient is protected by the Health Insurance Portability and Accountability Act (HIPAA) and Texas law. Our
        Notice of Privacy Practices explains how we may use it and the rights you have. To get a copy, ask at our office or call {phoneLink}.
      </p>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and other services",
    content: (
      <>
        <p>We do not use advertising or analytics cookies on this website.</p>
        <p>
          Some pages load content from other companies, including maps from Google and images from outside image hosts. These companies may receive your IP
          address and, in the case of Google Maps, may set their own cookies. Our links to other websites are covered by those websites&rsquo; own policies.
        </p>
      </>
    ),
  },
  {
    id: "security",
    title: "Keeping information safe",
    content: (
      <p>
        We take reasonable steps to protect your information and keep it only as long as we need it or the law requires. No website or email can be guaranteed
        completely secure, so please call us about anything sensitive.
      </p>
    ),
  },
  {
    id: "children",
    title: "Children's privacy",
    content: <p>Appointment requests for children should be made by a parent or guardian. We do not knowingly collect information from children under 13 through this website.</p>,
  },
  {
    id: "your-choices",
    title: "Your choices",
    content: (
      <p>
        You can ask us to see, correct or delete the information you sent through this website, or to stop texting or emailing you. Call {phoneLink} or write to{" "}
        {emailLink}. Some records must be kept by law.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    content: <p>If we change this policy, we will post the new version here and update the date at the top of the page.</p>,
  },
  {
    id: "contact",
    title: "Contact us",
    content: (
      <>
        <p>For any question about this policy or your information, contact us:</p>
        {contactDetails}
      </>
    ),
  },
];

export default function PrivacyPolicy() {
  return <LegalSections sections={sections} />;
}
