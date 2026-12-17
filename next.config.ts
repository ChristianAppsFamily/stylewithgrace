import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  allowedDevOrigins: process.env.CODEX_PREVIEW_HOST ? [process.env.CODEX_PREVIEW_HOST] : [],
  images: { formats: ["image/webp"], qualities: [75, 85, 90] },
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ...(process.env.SITE_INDEXABLE === "true"
          ? [] : [{ key: "X-Robots-Tag", value: "noindex, nofollow" }]),
      ],
    }];
  },
};

export default nextConfig;
