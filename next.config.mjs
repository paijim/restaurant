/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/',
        destination: '/home',
        permanent: true, // true = redirection permanente (308), false = temporaire (307)
      },
    ];
  },
};

export default nextConfig;
