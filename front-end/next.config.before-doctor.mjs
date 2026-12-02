import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js";
export default function config(phase) {
  const backend = process.env.BACKEND_URL?.trim();
  if(!backend && phase !== PHASE_DEVELOPMENT_SERVER) throw new Error("BACKEND_URL is required for production. Set your website API URL before building.",);
  const apiOrigin = (backend || "http://api.saqtauai.com/api/v1").replace(/\/$/, "");
  if (!["http:", "https:"].includes(new URL(apiOrigin).protocol)) throw new Error("Invalid BACKEND_URL protocol");
  return {
    async headers() {
      return [
        {
          source: "/.well-known/apple-app-site-association",
          headers: [{ key: "Content-Type", value: "application/json" }],
        },
        {
          source: "/family/invite/:token",
          headers: [
            { key: "Referrer-Policy", value: "no-referrer" },
            { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
            { key: "Cache-Control", value: "private, no-store" },
          ],
        },
        {
          source: "/auth/reset-password/:path*",
          headers: [
            { key: "Referrer-Policy", value: "no-referrer" },
            { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
            { key: "Cache-Control", value: "private, no-store" },
          ],
        },
      ];
    },
    async rewrites() {
      return [
        {
          source: "/api/:path*",
          destination: `${apiOrigin}/api/:path*`,
        },
      ];
    },
  };
}
