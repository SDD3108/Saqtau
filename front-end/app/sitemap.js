export default function sitemap() {
  return ["", "/support", "/privacy"].map(path => ({ url: `https://saqtauai.com${path}`, changeFrequency: "monthly", priority: path ? 0.5 : 1 }));
}
