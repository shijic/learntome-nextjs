/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'leartome.lon1.digitaloceanspaces.com',
      },
    ],
  },
};

export default nextConfig;
