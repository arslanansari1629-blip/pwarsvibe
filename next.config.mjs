/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "static.pw.live" },
      { protocol: "https", hostname: "d2bps9p1kiy4ka.cloudfront.net" },
      { protocol: "https", hostname: "nexuslearnings.ai.studio" },
      { protocol: "https", hostname: "nexuslearning.org" },
      { protocol: "https", hostname: "cdn-icons-png.flaticon.com" },
    ],
  },
};

export default nextConfig;
