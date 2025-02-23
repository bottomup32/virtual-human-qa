import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Vercel 배포를 위한 설정
  trailingSlash: true,
  output: 'standalone',
  // 정적 페이지 최적화
  reactStrictMode: true,
  // 추가 설정
  poweredByHeader: false,
  // 빌드 시 에러 대신 경고로 처리
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  // 정적 내보내기 설정
  experimental: {
    appDocumentPreloading: true,
  },
};

export default nextConfig;
