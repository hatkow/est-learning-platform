import type { Metadata } from 'next'
import { Noto_Sans_JP } from 'next/font/google'
import Script from 'next/script'
import { Analytics } from '@vercel/analytics/next'
import { siteUrl } from '@/lib/site'
import './globals.css'

// Google Analytics（GA4）。未設定でも壊れず、IDを設定した瞬間に計測が始まる。
const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID

const noto = Noto_Sans_JP({
  subsets: ['latin'],
  weight: ['400', '500', '700', '900'],
  variable: '--font-noto',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'AI・Power Platformスクール | イースト株式会社 DX推進動画学習',
    template: '%s | AI・Power Platformスクール',
  },
  description:
    'イースト株式会社が運営するAI・Power Platformスクール。Copilot・AIエージェント・Power Platform（Power Apps / Power Automate / Power BI）の操作を動画で学び、ノーコードでの内製化（市民開発）を支援します。',
  openGraph: {
    type: 'website',
    locale: 'ja_JP',
    siteName: 'AI・Power Platformスクール',
  },
  twitter: {
    card: 'summary_large_image',
  },
  // Google Search Console の所有権確認（URLプレフィックスプロパティ／HTMLタグ方式）。
  // ドメインプロパティはDNSのTXTレコードでしか確認できず、この方式では通らない。
  // <meta name="google-site-verification" content="..."> として出力される。
  // このトークンは公開HTMLに載る前提のもので秘密情報ではない（ドメインと対になっており、
  // 他サイトに貼っても意味をなさない）。確認が通った後も、外すと所有権が失われるため残す。
  verification: {
    google: 'O0wrvlf7P3ze5XigGNejtJeNiKTUNDUEeGUnEEqshpU',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: 'イースト株式会社',
      url: siteUrl,
      logo: `${siteUrl}/icon.svg`,
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: 'AI・Power Platformスクール',
      publisher: { '@id': `${siteUrl}/#organization` },
      potentialAction: {
        '@type': 'SearchAction',
        target: `${siteUrl}/courses?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className={noto.variable}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {GA_MEASUREMENT_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_MEASUREMENT_ID}');
              `}
            </Script>
          </>
        )}
        {children}
        {/*
          Vercel Web Analytics。GA4の閲覧権限が無くても、流入元（chatgpt.com 等のAI経由を含む）と
          ページ別の閲覧をVercelのダッシュボードで確認するために入れている（2026-10-30）。
          Cookieを使わず、個人を特定する情報も送らない。Vercel上で有効化されていない環境
          （ローカル等）では何も送信されない。
        */}
        <Analytics />
      </body>
    </html>
  )
}
