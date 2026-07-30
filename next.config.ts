import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "192.168.1.52",
    "localhost:3000",
    "192.168.1.52:3000",
    "10.2.0.2",
    "10.2.0.2:3000",
  ],
};

export default nextConfig;