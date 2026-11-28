import { SiGithub, SiNpm } from "react-icons/si";

export function Section({
  id,
  title,
  lead,
  children,
}: {
  id: string;
  title: string;
  /** The introduction under the heading. Two or three lines on desktop. */
  lead?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="border-t border-line py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <h2
          id={`${id}-title`}
          className="font-display text-[clamp(2rem,4.5vw,3rem)] font-bold leading-[1.05] tracking-[-0.025em]"
        >
          {title}
        </h2>
        {lead && <Lead>{lead}</Lead>}
        <div className="mt-10 md:mt-12">{children}</div>
      </div>
    </section>
  );
}

/** Section introduction: one size, one measure, one spacing, everywhere. */
export function Lead({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-4 max-w-[44rem] text-[1.1875rem] leading-[1.6] text-muted">
      {children}
    </p>
  );
}

export function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="font-display text-2xl font-semibold tracking-tight">
      {children}
    </h3>
  );
}

export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full border border-line px-3 py-0.5 text-sm text-muted"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

const brandIcons = { github: SiGithub, npm: SiNpm };

/**
 * A round logo button for an outbound link. The logo is the whole label on
 * screen; screen readers and the hover tooltip get the full text.
 */
export function BrandLink({
  brand,
  href,
  label,
}: {
  brand: keyof typeof brandIcons;
  href: string;
  label: string;
}) {
  const Icon = brandIcons[brand];
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      title={label}
      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-ink hover:border-ink hover:bg-ink hover:text-paper"
    >
      <Icon aria-hidden className={brand === "npm" ? "h-5 w-5" : "h-[1.15rem] w-[1.15rem]"} />
    </a>
  );
}

export { SiGithub as GithubIcon };
