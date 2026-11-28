import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/figtree";
import "./globals.css";
import { profile } from "@/data/profile";

const description =
  "Software engineer with 7+ years in full-stack and AI engineering. Open-source author, technical writer with over a million article views, Topmate mentor, and author of Bravo React JS Machine Coding.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: `${profile.name} – Senior Software Engineer, Full Stack and AI`,
  description,
  openGraph: {
    title: `${profile.name} – Senior Software Engineer, Full Stack and AI`,
    description,
    url: profile.siteUrl,
    type: "website",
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
