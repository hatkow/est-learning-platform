import Link from 'next/link'
import { ArrowRight, ShieldCheck } from 'lucide-react'

// AI・データガバナンスを扱うコラムの記事末尾に、法人研修のバナー（BusinessBanner）の代わりに出す
// AI・データガバナンス設計支援LP（/ai-governance）への誘導。対象の記事はslugで指定する。
export const GOVERNANCE_COLUMN_SLUGS = [
  'what-is-shadow-ai',
  'microsoft-purview-introduction',
  'information-leakage-control-defense',
  'ai-governance-getting-started',
]

export default function GovernanceBanner() {
  return (
    <section className="overflow-hidden rounded-2xl bg-est-950 text-white">
      <div className="relative p-8 md:p-10">
        <div className="absolute inset-0 bg-[radial-gradient(500px_300px_at_90%_-20%,rgba(255,255,255,0.12),transparent)]" />
        <div className="relative flex flex-col items-start gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold">
              <ShieldCheck size={13} /> AI・データガバナンス設計支援
            </span>
            <h2 className="mt-3 text-2xl font-black md:text-3xl">
              自社のAIガバナンス、どこから始めますか？
            </h2>
            <p className="mt-2 max-w-xl text-sm text-blue-50/90">
              Microsoft 365 Copilot・Purviewを軸に、AIが扱う情報の可視化から、ラベル・DLPの設計、運用まで支援します。
              まずは無料相談・簡易診断から。
            </p>
          </div>
          <Link href="/ai-governance" className="btn btn-lg shrink-0 bg-white text-est-950 hover:bg-blue-50">
            詳しく見る <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  )
}
