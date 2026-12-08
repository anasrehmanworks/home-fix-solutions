/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com"
      }
    ]
  },
  async redirects() {
    return [
      {
        source: "/garage-door-repair",
        destination: "/services/garage-door-repair",
        permanent: true
      },
      {
        source: "/garage-door-installation",
        destination: "/services/garage-door-installation",
        permanent: true
      },
      {
        source: "/garage-door-opener-repair",
        destination: "/services/garage-door-opener-repair",
        permanent: true
      },
      {
        source: "/garage-door-spring-repair",
        destination: "/services/garage-door-spring-repair",
        permanent: true
      },
      {
        source: "/garage-door-cable-repair",
        destination: "/services/garage-door-cable-repair",
        permanent: true
      },
      {
        source: "/garage-door-maintenance",
        destination: "/services/garage-door-maintenance",
        permanent: true
      },
      {
        source: "/commercial-garage-doors",
        destination: "/services/commercial-garage-door-repair",
        permanent: true
      },
      {
        source: "/residential-garage-doors",
        destination: "/services/garage-door-repair",
        permanent: true
      }
    ];
  }
};

export default nextConfig;
