import Image from "next/image";
import { Lead } from "@/components/Section";
import { about, links } from "@/data/profile";

/**
 * A short introduction under the hero numbers, in the same layout as the Book
 * section. The photo is used exactly as it is; the frame has the photo's own
 * shape (4:3, landscape), so nothing is cropped.
 */
export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="border-t border-line bg-surface py-14 md:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-9 px-5 md:px-8 md:grid-cols-[minmax(0,23rem)_1fr] md:gap-14 lg:grid-cols-[minmax(0,27rem)_1fr]">
        <div className="relative mx-auto aspect-[4/3] w-full max-w-[22rem] overflow-hidden md:max-w-[23rem] lg:max-w-[27rem] rounded-2xl bg-line shadow-[0_32px_60px_-24px_rgba(19,28,51,0.6)]">
          <Image
            src={about.photo}
            alt={about.photoAlt}
            fill
            sizes="(min-width: 1024px) 432px, (min-width: 768px) 368px, 352px"
            className="object-cover"
          />
        </div>

        <div>
          {/* <p className="text-sm font-semibold text-cobalt">{about.label}</p> */} 
          <h2
            id="about-title"
            className="mt-4 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1] tracking-[-0.03em]"
          >
            {about.heading}
          </h2>
          {about.paragraphs.map((paragraph) => (
            <Lead key={paragraph}>{paragraph}</Lead>
          ))}
          {/* <p className="mt-8">
            <a
              href={links.linkedin}
              className="inline-block rounded-full bg-cobalt px-6 py-3 font-semibold text-paper hover:bg-ink"
              target="_blank"
            >
              Connect on LinkedIn
            </a>
          </p> */}
        </div>
      </div>
    </section>
  );
}