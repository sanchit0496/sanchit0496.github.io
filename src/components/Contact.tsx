import type { IconType } from "react-icons";
import { FaLinkedinIn } from "react-icons/fa6";
import { FiCalendar } from "react-icons/fi";
import { SiGithub, SiGmail, SiMedium, SiNpm } from "react-icons/si";
import { links, profile } from "@/data/profile";

const contacts: { label: string; hint: string; href: string; Icon: IconType }[] = [
  {
    label: "LinkedIn",
    hint: "Follow and message me on LinkedIn",
    href: links.linkedin,
    Icon: FaLinkedinIn,
  },
  {
    label: "Email",
    hint: `Email ${profile.email}`,
    href: `mailto:${profile.email}`,
    Icon: SiGmail,
  },
  {
    label: "Topmate",
    hint: "Book a session on Topmate",
    href: links.topmate,
    Icon: FiCalendar,
  },
  {
    label: "GitHub",
    hint: "See my code on GitHub",
    href: links.github,
    Icon: SiGithub,
  },
  {
    label: "Medium",
    hint: "Read my articles on Medium",
    href: links.medium,
    Icon: SiMedium,
  },
  {
    label: "npm",
    hint: "MetricBoard on npm",
    href: links.npm,
    Icon: SiNpm,
  },
];

/** The closing section and footer: one line of text and a row of logo links. */
export function Contact() {
  return (
    <footer
      id="contact"
      aria-labelledby="contact-title"
      className="border-t border-line bg-panel text-panel-fg"
    >
      <div className="mx-auto max-w-6xl px-5 py-14 text-center md:px-8 md:py-16">
        <h2
          id="contact-title"
          className="font-display text-[clamp(2.25rem,5vw,3.25rem)] font-bold leading-none tracking-[-0.03em]"
        >
          Say hello.
        </h2>
        <p className="mx-auto mt-4 max-w-[34rem] text-lg opacity-80">
          Open to conversations with fellow engineers, new opportunities and
          mentorship.
        </p>

        <ul className="mx-auto mt-8 grid max-w-[17rem] grid-cols-3 justify-items-center gap-y-6 sm:flex sm:max-w-none sm:justify-center sm:gap-x-7">
          {contacts.map(({ label, hint, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                title={hint}
                aria-label={hint}
                rel="me noopener"
                className="group flex w-16 flex-col items-center gap-2"
                target="_blank"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-panel-fg/30 transition-colors group-hover:border-amber group-hover:bg-amber group-hover:text-[#131c33]">
                  <Icon aria-hidden className="h-5 w-5" />
                </span>
                <span className="text-sm opacity-80 group-hover:opacity-100">
                  {label}
                </span>
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-10 border-t border-panel-fg/20 pt-5 text-sm opacity-60">
          © {new Date().getFullYear()} {profile.name}
        </p>
      </div>
    </footer>
  );
}