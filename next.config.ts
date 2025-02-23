import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Vercel 배포를 위한 설정
  trailingSlash: false,
  output: 'standalone',
  // 정적 페이지 최적화
  reactStrictMode: true,
  swcMinify: true
};

export default nextConfig;
