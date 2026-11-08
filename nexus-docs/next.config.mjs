/** @type {import('next').NextConfig} */
const nextConfig = {
  // Nexus source lives in ../design-systems/nexus (shared with the portfolio repo);
  // only what the docs import gets bundled — nothing else from the repo is deployed.
  experimental: { externalDir: true },
};

export default nextConfig;
