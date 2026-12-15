/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // TEMPORARY: About needs a redesign. Remove this redirect (and restore
      // the About link in components/Nav.tsx) when it is ready.
      { source: "/about", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
