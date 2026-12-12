import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Inlined so client components see it too (lib/optimized-src.ts).
  env: { DISABLE_IMAGE_OPT: process.env.DISABLE_IMAGE_OPT ?? "" },
  // qualities must list every value passed to <Image quality>; Next 16 makes
  // this required and warns today. 75 is the default, 82 is what the hero uses.
  // DISABLE_IMAGE_OPT: set at build time on hosts too small to resize images
  // (Wasmer: the optimizer exhausts instance memory and every request 500s).
  images: {
    ...(process.env.DISABLE_IMAGE_OPT === "true" && {
      loader: "custom" as const,
      loaderFile: "./lib/image-loader.ts",
      // Only the widths scripts/gen-responsive.js builds.
      deviceSizes: [640, 828, 1080, 1600],
    }),
    formats: ["image/avif", "image/webp"],
    qualities: [75, 82],
  },
  // public/ files get no cache header by default, so every visit refetched them.
  async headers() {
    return ["/images/:path*", "/_img/:path*"].map((source) => ({
      source,
      headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
    }));
  },
  async redirects() {
    // First remove Vercel's existing apex -> www domain redirect. Enabling
    // the inverse rule before that hosting change would create a loop.
    const hosts = ["udv-new.vercel.app"];
    if (process.env.ENABLE_WWW_REDIRECT === "true") {
      hosts.push("www.untouchdestination.com");
    }
    return hosts.map((host) => ({
      source: "/:path*",
      has: [{ type: "host" as const, value: host.replaceAll(".", "\\.") }],
      destination: "https://untouchdestination.com/:path*",
      permanent: true,
    }));
  },
};

export default nextConfig;
