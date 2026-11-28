
import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/figtree";
import "./globals.css";
import { profile } from "@/data/profile";

const description =
  "Sanchit is a Senior Software Engineer with 7+ years of experience building scalable software solutions across full-stack engineering and AI. Explore his technical writing, open-source work, engineering projects, and developer mentorship.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: `${profile.name} – Senior Full Stack AI Engineer`,
  description,
  openGraph: {
    title: `${profile.name} – Senior Full Stack AI Engineer`,
    description,
    url: profile.siteUrl,
    type: "website",
    images: [
      {
        url: "/og-image.jpeg",
        width: 1200,
        height: 630,
        alt: "Sanchit – Senior Full Stack AI Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} – Senior Full Stack AI Engineer`,
    description,
    images: ["/og-image.jpeg"],
  },
};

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
    <html lang="en" className="antialiased">
      <body>{children}</body>
    </html>
  );
}
