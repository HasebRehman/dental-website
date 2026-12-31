import { GraduationCap, Heart, LucideIcon, Smile, UserRound } from "lucide-react";

export interface DoctorProfileData {
  name: string;
  shortName: string;
  tagline: string;
  quote: string;
  image: string;
  imageAlt: string;
  href: string;
  facts: { label: string; value: string }[];
  story: { title: string; text: string; icon: LucideIcon; tags?: string[] }[];
  memberships?: string[];
  invitation: string;
}

export const doctorProfiles = {
  "dr-rajvir-singh": {
    name: "Dr. Rajvir Singh",
    shortName: "Dr. Raj",
    tagline: "“Dr. Raj” • Serving Dallas, TX & Surrounding Areas",
    quote: "Every smile has a story. Our goal is to make sure yours is healthy, confident, and filled with comfort.",
    image: "/img/Dr.-Raj-Family.jpg",
    imageAlt: "Dr. Rajvir Singh with his wife and their two dogs",
    href: "/doctors/dr-rajvir-singh",
    facts: [
      { label: "Specialty", value: "General & Family Dentistry" },
      { label: "Experience", value: "11+ Years Clinical Experience" },
      { label: "Education", value: "DDS, Nova Southeastern University" },
      { label: "Languages", value: "English, Punjabi, Urdu" },
    ],
    story: [
      {
        title: "Meet Dr. Rajvir Singh",
        icon: UserRound,
        text: "Dr. Rajvir Singh grew up in Arlington, TX, and is a Dallas local. As a native Texan, he uses his love for dentistry to help patients in his community of all ages by ensuring everyone has a smile they can be proud of. He looks forward to seeing you at your next visit, so he can help make a difference in your dental needs!",
      },
      {
        title: "Inspiration into Dentistry",
        icon: Heart,
        text: "Coming from a hard-working immigrant family, from a young age Dr. Singh was instilled with values of hard work and honesty. He knew he wanted to pursue a career in the healthcare field and combine his passion with his skillset to help those in need. As a result, he majored in Biology at the University of Texas at Arlington and decided to follow his dreams in dentistry. Dentistry proved to be the perfect embodiment of combining Dr. Singh’s strong work ethic with the ability to directly use his hands to help put a smile on his patients’ faces.",
      },
      {
        title: "Academics & Advanced Training",
        icon: GraduationCap,
        text: "Dr. Singh chose to begin his academic studies at the University of Texas at Arlington. After obtaining his bachelor’s degree, he went on to complete dental school at Nova Southeastern University in Florida. He has completed advanced training in implants, root canal therapy, and Invisalign, along with many other fields of dentistry.",
        tags: ["Implants", "Root Canal Therapy", "Invisalign"],
      },
      {
        title: "Time Spent Outside of Dentistry",
        icon: Smile,
        text: "Dr. Singh enjoys spending time with his wife and their two dogs: a Great Pyrenees and a Chow Shepherd. When he’s not hard at work fixing smiles in the office, Dr. Singh is always eager to visit new cities, try new foods, and explore natural landscapes through hiking. Dr. Singh is an avid sports fan as well and enjoys keeping up with the latest in sports, particularly football and basketball.",
      },
    ],
    memberships: ["Academy of General Dentistry", "American Dental Association", "Texas Dental Association"],
    invitation:
      "Experiencing tooth pain or due for a routine checkup? Dr. Raj and our caring Dallas team are here to help you smile with confidence!",
  },
  "dr-tiffany-pham": {
    name: "Dr. Tiffany Pham",
    shortName: "Dr. Pham",
    tagline: "Pediatric & Family Dentistry Specialist • Dallas, TX",
    quote:
      "Creating a comfortable, stress-free environment for patients of all ages—especially children—is the heart of my practice.",
    image: "/img/Dr.-Pham-Family.jpg",
    imageAlt: "Dr. Tiffany Pham with her family",
    href: "/doctors/dr-tiffany-pham",
    facts: [
      { label: "Specialty", value: "Pediatric & Family Care" },
      { label: "Experience", value: "10+ Years Dedicated Experience" },
      { label: "Education", value: "DDS, UTHealth School of Dentistry" },
      { label: "Languages", value: "English, Spanish" },
    ],
    story: [
      {
        title: "Meet Dr. Tiffany Pham",
        icon: UserRound,
        text: "Dr. Tiffany Pham is a highly accomplished dentist known for her dedication to providing exceptional oral care. She earned her degree with honors from the UTHealth School of Dentistry, showcasing her commitment to academic excellence and proficiency in the field. Dr. Pham is passionate about working with patients of all ages, with a special focus on creating a positive dental experience for children.",
      },
      {
        title: "Patient Well-Being & Gentle Approach",
        icon: Heart,
        text: "Her professional journey is characterized by a genuine concern for her patient’s well-being, ensuring a comfortable and stress-free environment during dental procedures. Dr. Pham’s expertise extends beyond clinical excellence to the ability to connect with individuals of diverse age groups, making her a sought-after practitioner for families.",
      },
      {
        title: "Outside the Clinic",
        icon: Smile,
        text: "In addition to her thriving dental practice, Dr. Pham is an avid tennis player, finding joy and relaxation on the court. However, her greatest joy comes from her role as a mother to a wonderful young daughter. Balancing her professional success with a fulfilling personal life, Dr. Pham embodies a holistic approach to health and happiness, enriching both her practice and the community she serves.",
      },
    ],
    invitation: "Looking for a gentle dentist for your children or family? Dr. Pham and our Dallas team are excited to meet you!",
  },
} satisfies Record<string, DoctorProfileData>;

export type DoctorId = keyof typeof doctorProfiles;
