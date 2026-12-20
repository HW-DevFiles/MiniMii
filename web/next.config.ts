import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep this task from generating project instruction files.
  agentRules: false,
  experimental: { agentUpgrade: false },
};
export default nextConfig;
