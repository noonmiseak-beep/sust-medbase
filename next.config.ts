import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // نقلناه بره الـ experimental وبقى في الجدر مباشرة عشان يقبله الـ TypeScript
  allowedDevOrigins: ["192.168.1.52", "localhost:3000", "192.168.1.52:3000"]
};

export default nextConfig;