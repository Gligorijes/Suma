import os from "node:os";
import type { NextConfig } from "next";

/**
 * `next dev` binds to 0.0.0.0 so the site is reachable from other devices on
 * the local network. Allow this machine's LAN addresses/hostnames as dev
 * origins so Next.js does not block dev assets or HMR when the site is opened
 * through `http://<LAN-IP>:3000` instead of localhost.
 */
function localDevOrigins(): string[] {
  const hostname = os.hostname();
  const addresses = Object.values(os.networkInterfaces())
    .flatMap((entries) => entries ?? [])
    .filter((entry): entry is os.NetworkInterfaceInfo => Boolean(entry) && entry.family === "IPv4" && !entry.internal)
    .map((entry) => entry.address);
  return Array.from(
    new Set([
      "*.local",
      hostname,
      hostname.toLowerCase(),
      `${hostname}.local`,
      `${hostname.toLowerCase()}.local`,
      ...addresses,
    ]),
  ).filter(Boolean);
}

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  allowedDevOrigins: localDevOrigins(),
  // The app is fully prerenderable without Partial Prerendering; keeping the
  // classic model means unknown dynamic routes return a real 404 status.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

export default nextConfig;
