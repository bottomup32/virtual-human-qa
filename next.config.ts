import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Vercel 배포를 위한 설정
  trailingSlash: false,
  output: 'standalone',
  // 정적 페이지 최적화
  reactStrictMode: true,
  // 리다이렉션 규칙
  async redirects() {
    return [
      {
        source: '/',
        destination: '/qa-generation',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
