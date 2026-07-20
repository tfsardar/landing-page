import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  outputFileTracingIncludes: {
    "/api/**/*": ["./generated/prisma/**/*"],
  },
};

export default nextConfig;