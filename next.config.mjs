/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/services.html', destination: '/services', permanent: true },
      { source: '/industries.html', destination: '/industries', permanent: true },
      { source: '/about.html', destination: '/about', permanent: true },
      { source: '/contact.html', destination: '/contact', permanent: true },
      { source: '/build-software.html', destination: '/build-software', permanent: true },
      { source: '/portfolio.html', destination: '/portfolio', permanent: true },
      { source: '/offers.html', destination: '/offers', permanent: true },
      { source: '/live-demo.html', destination: '/live-demo', permanent: true }
    ];
  }
};

export default nextConfig;
