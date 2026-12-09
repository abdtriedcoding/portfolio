const siteUrl = process.env.NEXT_PUBLIC_DOMAIN || "https://abdullahsidd.vercel.app";

export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
