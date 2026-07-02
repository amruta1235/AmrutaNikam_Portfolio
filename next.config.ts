import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'image.thum.io' },
      { protocol: 'https', hostname: 'www.spandanenterprises.com' },
      { protocol: 'https', hostname: 'skyliths.com' },
      { protocol: 'https', hostname: 'algo.skylith.cloud' },
      { protocol: 'https', hostname: 'usdt.skylith.cloud' },
      { protocol: 'https', hostname: 'skypay.skylith.cloud' },
      { protocol: 'https', hostname: 'greenraiseagro.com' },
      { protocol: 'https', hostname: 'www.greenraiseagro.com' },
      { protocol: 'https', hostname: 'www.greenriseagro.com' },
      { protocol: 'https', hostname: 'greenraiseagro.in' },
      { protocol: 'https', hostname: 'mapacultural.saojosedobonfim.pb.gov.br' },
    ],
  },
};

export default nextConfig;
