import type { Metadata } from "next";
import { education, profile } from "@/lib/data";

export const siteUrl = profile.links.website;
export const siteName = profile.name;
export const siteDescription =
  "Portfolio of Jay Vaidya, Full Stack & DevOps Engineer specializing in React, Next.js, Node.js, AWS, and modern web technologies.";

export function toIsoDate(value: string): string | undefined {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
}

export function pageMetadata({
  title,
  description,
  path,
  absolute = false,
}: {
  title: string;
  description: string;
  path: string;
  absolute?: boolean;
}): Metadata {
  const ogTitle = absolute ? title : `${title} | ${siteName}`;

  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: ogTitle,
      description,
      url: path,
      siteName,
      locale: "en_US",
      type: "website",
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: `${profile.name} — ${profile.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: ["/twitter-image"],
    },
  };
}

const knowsAbout = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Electron",
  "REST APIs",
  "LLM integration",
  "PostgreSQL",
  "AWS",
  "Docker",
];

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: profile.name,
        url: siteUrl,
        image: `${siteUrl}/profile.webp`,
        jobTitle: "Full Stack & Integrations Engineer",
        description: profile.tagline,
        email: `mailto:${profile.email}`,
        worksFor: {
          "@type": "Organization",
          name: "Vyrix",
          logo: `${siteUrl}/vyrix_logo.jpeg`,
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: education.school,
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Pune",
          addressCountry: "IN",
        },
        knowsAbout,
        sameAs: [
          profile.links.github,
          profile.links.linkedin,
          profile.links.x,
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: profile.name,
        url: siteUrl,
        description: siteDescription,
        inLanguage: "en",
        author: { "@id": `${siteUrl}/#person` },
      },
    ],
  };
}

export function blogPostJsonLd(post: {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  tags: string[];
}) {
  const isoDate = toIsoDate(post.date);
  const url = `${siteUrl}/blog/${post.slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt || undefined,
    url,
    mainEntityOfPage: url,
    datePublished: isoDate,
    dateModified: isoDate,
    author: { "@type": "Person", name: profile.name, url: siteUrl },
    publisher: { "@type": "Person", name: profile.name, url: siteUrl },
    keywords: post.tags.length > 0 ? post.tags.join(", ") : undefined,
    inLanguage: "en",
  };
}

export function jsonLdScript(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
