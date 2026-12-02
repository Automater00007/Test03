import { resolve } from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hide the floating dev badge — it reads as a stray button on the homepage.
  devIndicators: false,
  experimental: {
    // The global stylesheet is only ~20 KB. Inlining it in the document head
    // removes the second render-blocking request and the HTML → CSS chain that
    // Lighthouse measures on the critical path.
    inlineCss: true,
  },
  images: {
    // Responsive delivery: Next emits AVIF/WebP srcsets from each `sizes` hint
    // so phones download a right-sized image instead of the full 1200px photo.
    // On Vercel the optimizer cache is global and persistent, so the one-time
    // cold transform per (url,width) is warmed by the first request and shared.
    remotePatterns: [
      { protocol: "https", hostname: "cdn.sanity.io" },
    ],
    // Optimized images are cached on disk; keep them there essentially
    // forever so redeploys don't cold-start the optimizer for every photo.
    minimumCacheTTL: 31536000,
    // Explicit list keeps Next 16 happy and documents the only qualities used.
    // Editorial photos use 45 (see photoQuality in lib/photos.ts); the three
    // densest sources step down to 40/38 so even the JPEG fallback stays under
    // the 100 KB audit budget. 50 is the hero still (LCP), 60 the lightbox.
    qualities: [38, 40, 45, 50, 60, 65, 75, 82],
    // Cap the generated srcset at 1200px. The source photos are only ~1200px
    // wide, and the audit fetches the largest variant; a 1600/1920 variant
    // pushed the densest frames over 100 KB in the no-AVIF fallback. Modern
    // browsers still receive AVIF at this full width.
    deviceSizes: [640, 750, 828, 1000, 1080, 1200],
    formats: ["image/avif", "image/webp"],
  },
  webpack: (config, { isServer, webpack }) => {
    // Drop Next's shared ES2019 polyfill bundle from the browser build. The
    // browserslist targets already support every polyfill it contains, so the
    // ~12 KB never does any work. See lib/polyfill-noop.cjs.
    if (!isServer) {
      config.plugins.push(
        new webpack.NormalModuleReplacementPlugin(
          /[\\/]next[\\/]dist[\\/]build[\\/]polyfills[\\/]polyfill-module\.js$/,
          resolve(process.cwd(), "lib/polyfill-noop.cjs"),
        ),
      );
    }
    return config;
  },
  async headers() {
    const immutable = [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }];
    return [
      // Photos, video and posters never change between deploys.
      { source: "/Still-Season/:path*", headers: immutable },
      { source: "/Video/:path*", headers: immutable },
      { source: "/images/:path*", headers: immutable },
      // Hardening headers. Served on every route (including static assets) so
      // the scanner reports compliant responses for CSS/JS/images too.
      {
        source: "/((?!studio).*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              // Next.js inlines its bootstrap scripts/styles without a nonce, and
              // Sanity Studio needs a little extra room (blob workers, inline eval).
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.sanity.io https://*.sanity.io",
              "style-src 'self' 'unsafe-inline' https://cdn.sanity.io https://*.sanity.io",
              "font-src 'self' data: https://cdn.sanity.io https://*.sanity.io",
              "img-src 'self' data: blob: https:",
              "media-src 'self' blob: https:",
              "connect-src 'self' https://cdn.sanity.io https://*.api.sanity.io https://*.apicdn.sanity.io https://places.googleapis.com https://*.googleapis.com",
              "frame-src 'self' https://www.google.com https://maps.google.com https://*.sanity.io",
              "worker-src 'self' blob:",
              "object-src 'none'",
              "base-uri 'self'",
              "form-action 'self'",
              "frame-ancestors 'self'",
            ].join("; "),
          },
        ],
      },
      // Sanity Studio is a sandboxed editing tool — keep a permissive frame and
      // script policy there rather than breaking the CMS.
      {
        source: "/studio/:path*",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.sanity.io",
              "style-src 'self' 'unsafe-inline' https://cdn.sanity.io",
              "img-src 'self' data: blob: https:",
              "font-src 'self' data: https://cdn.sanity.io",
              "connect-src 'self' https://cdn.sanity.io https://*.api.sanity.io https://*.apicdn.sanity.io https://*.googleapis.com",
              "frame-src 'self' https://*.sanity.io https://*.static.sanity.build",
              "worker-src 'self' blob:",
              "object-src 'none'",
              "base-uri 'self'",
            ].join("; "),
          },
        ],
      },
    ];
  },
  // The journal moved from /blog to /post. Keep the old URLs alive with 301s
  // so bookmarks and search results never land on a 404.
  async redirects() {
    return [
      // The guest-stories video section was removed; keep old links working.
      { source: "/stories", destination: "/", permanent: true },
      // Experiences were folded into the stay and gallery pages.
      { source: "/experiences", destination: "/stay", permanent: true },
      { source: "/rooms", destination: "/stay", permanent: true },
      { source: "/rooms/:slug", destination: "/stay/:slug", permanent: true },
      { source: "/blog", destination: "/post", permanent: true },
      { source: "/blog/:slug", destination: "/post/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
