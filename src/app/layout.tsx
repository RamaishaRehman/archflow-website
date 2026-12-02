import type { Metadata } from "next";
import "./globals.css";
import { site } from "@/content/site";

const title = `${site.name} | ${site.descriptor}`;

export const metadata: Metadata = {
  title,
  description: site.tagline,
  openGraph: {
    title,
    description: site.headline,
    type: "website",
    siteName: site.name,
    images: [{ url: "/brand/archflow-banner.png", width: 1584, height: 396, alt: `${site.name}: ${site.headline}` }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&family=Space+Grotesk:wght@300..700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="grain min-h-full flex flex-col bg-ink text-paper">{children}</body>
    </html>
  );
}
