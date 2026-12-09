const siteUrl = process.env.NEXT_PUBLIC_DOMAIN || "https://abdullahsidd.vercel.app";

export default function sitemap() {
  return ["", "/about", "/skills", "/work", "/faqs"].map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: "2026-12-08",
  }));
}
