/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // 프로필 사진(placehold.co) 같은 외부 이미지를 next/image로 쓰기 위한 허용 목록
    remotePatterns: [{ protocol: "https", hostname: "placehold.co" }],
  },
};

export default nextConfig;
