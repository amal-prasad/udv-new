import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // qualities must list every value passed to <Image quality>; Next 16 makes
  // this required and warns today. 75 is the default, 82 is what the hero uses.
  // DISABLE_IMAGE_OPT: set at build time on hosts too small to resize images
  // (Wasmer: the optimizer exhausts instance memory and every request 500s).
  images: {
    unoptimized: process.env.DISABLE_IMAGE_OPT === "true",
    formats: ["image/avif", "image/webp"],
    qualities: [75, 82],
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
