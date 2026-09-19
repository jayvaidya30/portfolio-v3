import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { jsonLdScript, personJsonLd, siteDescription, siteUrl } from "@/lib/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const title = "Jay Vaidya | Full Stack & DevOps Engineer";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s | Jay Vaidya",
  },
  description: siteDescription,
  applicationName: "Jay Vaidya Portfolio",
  authors: [{ name: "Jay Vaidya", url: siteUrl }],
  creator: "Jay Vaidya",
  publisher: "Jay Vaidya",
  category: "technology",
  keywords: [
    "Jay Vaidya",
    "Portfolio",
    "Full Stack Developer",
    "Integrations Engineer",
    "DevOps Engineer",
    "React",
    "Next.js",
    "Node.js",
    "AWS",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title,
    description: siteDescription,
    url: "/",
    siteName: "Jay Vaidya",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: siteDescription,
    creator: "@jayvaidya30",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b1016",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`dark ${geistSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdScript(personJsonLd()) }}
        />
        <Analytics />
      </body>
    </html>
  );
}
