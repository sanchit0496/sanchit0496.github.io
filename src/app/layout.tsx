import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { about, ebook, links, profile } from "@/data/profile";

/*
 * Fonts are loaded through next/font, which does two things for page speed:
 * it preloads the files, so they usually arrive before the first paint, and
 * it generates a fallback font with matching metrics, so text does not jump
 * if the real font arrives late.
 */
const display = localFont({
  src: "./fonts/bricolage-grotesque-latin-wght-normal.woff2",
  weight: "200 800",
  display: "swap",
  variable: "--font-bricolage",
});

const sans = localFont({
  src: "./fonts/figtree-latin-wght-normal.woff2",
  weight: "300 900",
  display: "swap",
  variable: "--font-figtree",
});

const description =
  "Sanchit is a Senior Full Stack AI Engineer with 7+ years of experience building scalable software solutions across full-stack engineering and AI. Explore his technical writing, open-source work, engineering projects, and developer mentorship.";

const siteTitle = `${profile.name} – Senior Full Stack AI Engineer`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  // Tells search engines this is the one true address of the page.
  alternates: { canonical: "/" },
  title: siteTitle,
  description,
  openGraph: {
    title: siteTitle,
    description,
    url: profile.siteUrl,
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: siteTitle,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description,
    images: ["/og-image.jpg"],
  },
};

/*
 * Structured data: a machine-readable description of who this site is about.
 * Search engines use it to connect the site to the profiles listed in sameAs.
 * Everything here should also be visible somewhere on the page.
 */
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${profile.siteUrl}/#website`,
      url: `${profile.siteUrl}/`,
      name: siteTitle,
      description,
      inLanguage: "en",
    },
    {
      "@type": "ProfilePage",
      "@id": `${profile.siteUrl}/#page`,
      url: `${profile.siteUrl}/`,
      isPartOf: { "@id": `${profile.siteUrl}/#website` },
      mainEntity: { "@id": `${profile.siteUrl}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${profile.siteUrl}/#person`,
      name: profile.name,
      alternateName: [profile.handle, ...profile.otherNames],
      url: `${profile.siteUrl}/`,
      image: `${profile.siteUrl}${about.photo}`,
      jobTitle: "Senior Full Stack AI Engineer",
      description,
      worksFor: { "@type": "Organization", name: "Optum" },
      knowsAbout: [
        "Full-stack engineering",
        "Artificial intelligence",
        "Retrieval-augmented generation",
        "Agentic AI",
        "React",
        "Next.js",
        "Node.js",
        "Software architecture",
        "System design",
      ],
      sameAs: [
        links.linkedin,
        links.github,
        links.medium,
        links.topmate,
        links.unacademy,
      ],
    },
    {
      "@type": "Book",
      "@id": `${profile.siteUrl}/#book`,
      name: ebook.title,
      description: ebook.description,
      author: { "@id": `${profile.siteUrl}/#person` },
      bookFormat: "https://schema.org/EBook",
      inLanguage: "en",
      url: links.ebook,
    },
  ],
};

/*
 * Runs before the page paints, so the right theme is there from the first
 * frame: the visitor's saved choice if they made one, otherwise their device
 * setting.
 */
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){}})()`;

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2f4f8" },
    { media: "(prefers-color-scheme: dark)", color: "#0f1629" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} antialiased`}
      // The theme script below changes data-theme before React loads.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}