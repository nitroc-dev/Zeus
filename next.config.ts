import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const isDev = process.env.NODE_ENV === "development";

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://va.vercel-scripts.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "connect-src 'self' https://vitals.vercel-insights.com https://va.vercel-scripts.com",
  "media-src 'none'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "upgrade-insecure-requests",
].join("; ");

const nextConfig: NextConfig = {
  devIndicators: false,
  // Automatic memoisation; removes the need for manual useMemo/useCallback.
  reactCompiler: true,
  async rewrites() {
    // A second address for the sitemap. Search Console has been stuck on
    // "Couldn't fetch" for /sitemap.xml since November while Google's live
    // test reads it fine; the same file under a new URL gets a fresh fetch.
    return [{ source: "/sitemap-pages.xml", destination: "/sitemap.xml" }];
  },
  async redirects() {
    // The contact page was removed; the email now sits in the home hero.
    return [
      { source: "/contact", destination: "/", permanent: true },
      { source: "/fr/contact", destination: "/fr", permanent: true },
      { source: "/en/contact", destination: "/", permanent: true },
      // Selene was removed from the site; Google still had both pages
      // indexed, so send them to the home page instead of a 404.
      { source: "/projects/selene", destination: "/", permanent: true },
      { source: "/fr/projects/selene", destination: "/fr", permanent: true },
      { source: "/en/projects/selene", destination: "/", permanent: true },
      // English is served without a prefix; make /en URLs a permanent
      // redirect so Google consolidates them instead of seeing duplicates.
      { source: "/en", destination: "/", permanent: true },
      // Generated preview images keep their /en URL (that is where Next
      // serves them), so they are excluded.
      {
        source: "/en/:path((?!.*opengraph-image).*)",
        destination: "/:path",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            // No includeSubDomains/preload: *.nitroc.xyz homelab services
            // (infra/homelab) are LAN-only and must not inherit this policy.
            key: "Strict-Transport-Security",
            value: "max-age=31536000",
          },
          {
            key: "Content-Security-Policy",
            value: csp,
          },
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin",
          },
          {
            key: "Cross-Origin-Resource-Policy",
            value: "same-origin",
          },
          {
            key: "Cross-Origin-Embedder-Policy",
            value: "credentialless",
          },
        ],
      },
      {
        // Social crawlers and other sites must be able to load the preview
        // images. Listed last so it overrides the same-origin default above.
        source: "/(.*)/opengraph-image(.*)",
        headers: [
          { key: "Cross-Origin-Resource-Policy", value: "cross-origin" },
          // Preview images are not pages: keep them out of Google's index
          // reports. Link previews (LinkedIn, X, Slack) ignore this header.
          { key: "X-Robots-Tag", value: "noindex" },
        ],
      },
      {
        source: "/opengraph-image(.*)",
        headers: [
          { key: "Cross-Origin-Resource-Policy", value: "cross-origin" },
          { key: "X-Robots-Tag", value: "noindex" },
        ],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
