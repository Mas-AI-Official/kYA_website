// `npm run cf:build` exports the page as plain files for Cloudflare. npm sets
// this variable to the script's name on every system, Windows included.
const forCloudflare = process.env.npm_lifecycle_event === "cf:build";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  ...(forCloudflare
    ? {
        output: "export",
        // A static export can't contain API routes. Counting only .tsx files as
        // routes leaves out api/waitlist/route.ts, which worker/index.ts serves.
        pageExtensions: ["tsx"],
        // No image optimizer runs behind a static export.
        images: { unoptimized: true },
      }
    : {
        // Self-contained server bundle for Docker.
        // Outputs .next/standalone with only the files the runtime needs.
        output: "standalone",
      }),
};

export default nextConfig;
