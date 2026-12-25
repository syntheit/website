// Dev only: links between pages drop ?v=, so carry it over from the page the
// click came from. See src/versions/README.md.
/** @type {import("next/dist/lib/load-custom-routes").Redirect[]} */
const versionRedirects = [
  {
    source: "/:path((?!api|_next|.*\\.).*)",
    has: [
      {
        type: "header",
        key: "referer",
        value: ".*[?&]v=(?<v>[12]|now)(?:&.*)?",
      },
    ],
    missing: [{ type: "query", key: "v" }],
    destination: "/:path?v=:v",
    permanent: false,
  },
];

/** @type {import("next").NextConfig} */
const config = {
  output: "standalone",
  outputFileTracingExcludes: { "/**": ["./src/versions/**"] },
  // Dev server is opened over Tailscale, by machine name or 100.x address.
  allowedDevOrigins: ["harbor", "raven", "100.*.*.*"],
  async redirects() {
    return [
      // /travel and /minigames were removed in the v2 redesign.
      { source: "/travel", destination: "/world", permanent: true },
      { source: "/minigames", destination: "/", permanent: true },
      { source: "/projects", destination: "/work", permanent: true },
      ...(process.env.NODE_ENV === "development" ? versionRedirects : []),
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.pexels.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
};

export default config;
