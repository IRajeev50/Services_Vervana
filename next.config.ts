import type { NextConfig } from "next";

// STATIC_EXPORT=1 (npm run build:static) builds plain HTML/CSS/JS into out/ for
// file hosting such as Hostinger shared hosting; the enquiry form then posts to a PHP script.
const isStatic = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  // Self-contained server build in .next/standalone for any Node.js host.
  output: isStatic ? "export" : "standalone",
  trailingSlash: isStatic,
  cacheComponents: !isStatic,
  partialPrefetching: !isStatic,
  env: { NEXT_PUBLIC_ENQUIRY_ENDPOINT: isStatic ? "/api/enquiry.php" : "/api/enquiry" },
  images: {
    unoptimized: isStatic,
    formats: ["image/avif", "image/webp"],
    qualities: [72, 75, 80],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
