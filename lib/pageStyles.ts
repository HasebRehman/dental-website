/** Page width and side padding shared by the inner pages */
export const pageContainer = "max-w-[1700px] mx-auto px-6 md:px-12 xl:px-16 2xl:px-20";

/** Framer Motion props: fade and rise once when scrolled into view */
export const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.6, ease: "easeOut" },
} as const;
