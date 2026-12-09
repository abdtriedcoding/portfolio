import { Metadata } from "next";
import { twMerge } from "tailwind-merge";
import { type ClassValue, clsx } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const siteUrl = process.env.NEXT_PUBLIC_DOMAIN || "https://abdullahsidd.vercel.app";

export function constructMetadata({
  title = "Abdullah — Full-stack AI engineer",
  description = "Full-stack AI engineer shipping TypeScript products end to end for US and UK clients, from React and Next.js interfaces to NestJS APIs, PostgreSQL, and production AI agents. Selected work, measured results, and how to get in touch.",
  image = "/socialphoto.webp",
  noIndex = false,
}: {
  title?: string;
  description?: string;
  image?: string;
  noIndex?: boolean;
} = {}): Metadata {
  return {
    title,
    description,
    applicationName: "Abdullah",
    authors: [{ name: "Abdullah", url: siteUrl }],
    creator: "@abdtriedcoding",
    publisher: "Abdullah",
    category: "technology",
    keywords: [
      "Abdullah",
      "full-stack engineer",
      "AI engineer",
      "React",
      "Next.js",
      "NestJS",
      "PostgreSQL",
      "TypeScript",
      "Gurugram",
    ],
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: "Abdullah",
      title,
      description,
      url: siteUrl,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
      creator: "@abdtriedcoding",
    },
    icons: {
      icon: [
        { url: "/logo.ico", media: "(prefers-color-scheme: light)" },
        { url: "/logo-dark.ico", media: "(prefers-color-scheme: dark)" },
      ],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    metadataBase: new URL(siteUrl),
  };
}
