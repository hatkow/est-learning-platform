/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'res.cloudinary.com' },
      { protocol: 'https', hostname: 'images.microcms-assets.io' },
      { protocol: 'https', hostname: 'i.ytimg.com' },
    ],
  },
  async redirects() {
    return [
      // 会社概要はサイト内に掲載せず、イースト株式会社の公式ページへ（2026-12 イースト社の依頼）。
      // 旧URLへの被リンク・検索結果からの流入を取りこぼさないよう恒久リダイレクトにする。
      { source: '/company', destination: 'https://www.est.co.jp/company/overview/', permanent: true },
    ]
  },
}

export default nextConfig
