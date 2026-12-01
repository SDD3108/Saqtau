export default function robots() {
  return { rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/auth/", "/family/invite/"] }, sitemap: "https://saqtauai.com/sitemap.xml" };
}
