const doctorHost = [
  { type: "host", value: "doctor.saqtauai.com" },
];

export function withSaqtauDoctor(config = {}) {
  if (typeof config === "function") {
    return async (...args) =>
      withSaqtauDoctor(await config(...args));
  }

  return {
    ...config,

    async rewrites() {
      const existing = (await config.rewrites?.()) || [];

      const routes = Array.isArray(existing)
        ? { beforeFiles: [], afterFiles: [], fallback: existing }
        : existing;

      return {
        ...routes,
        beforeFiles: [
          {
            source: "/",
            has: doctorHost,
            destination: "/doctor",
          },
          {
            source: "/:section(patients|attention|unread|settings)/:path*",
            has: doctorHost,
            destination: "/doctor/:section/:path*",
          },
          ...(routes.beforeFiles || []),
        ],
      };
    },

    async headers() {
      const existing = (await config.headers?.()) || [];

      const headers = [
        {
          key: "X-Robots-Tag",
          value: "noindex, nofollow, noarchive",
        },
        { key: "Referrer-Policy", value: "no-referrer" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Cache-Control", value: "private, no-store" },
      ];

      return [
        ...existing,
        { source: "/doctor/:path*", headers },
        { source: "/:path*", has: doctorHost, headers },
      ];
    },
  };
}
