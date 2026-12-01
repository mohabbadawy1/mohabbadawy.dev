/** @type {import('next').NextConfig} */
const nextConfig = {
  // Two hand-built pages: the CV site (public/index.html) and the freelance site at /hire (public/hire.html).
  async rewrites() {
    return [
      { source: '/', destination: '/index.html' },
      { source: '/hire', destination: '/hire.html' },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'DENY' },
        ],
      },
    ];
  },
};

export default nextConfig;
