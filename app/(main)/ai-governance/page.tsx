import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, BarChart3, Briefcase, MessageCircleQuestion, Plus, ShieldCheck } from 'lucide-react'
import { siteUrl } from '@/lib/site'

// AI・データガバナンス設計支援のLP（2026年12月〜）。
// 原稿はイースト株式会社のご回答（2026-12-08）、デザインはマーブルのデザイン案 v1 が元。
// 画像は public/images/ai-governance/ のAI生成画像（Higgsfieldで生成）。
//
// 先方の確認が済むまでは「確認用」：
// - 検索エンジンに出さない（robots: noindex）。sitemap・ナビにも載せていない
// - 料金の税込／税別が未確定（PRICE_TAX_NOTE）
// - AI問い合わせbotの枠は位置の仮置き（BotSlot）
// 公開時に、この3点と、関連コラム3本の記事末尾からの導線をまとめて対応する。

const PAGE_TITLE = 'AI・データガバナンス設計支援｜Microsoft 365 Copilot・Purview'
const PAGE_DESCRIPTION =
  'Microsoft 365 Copilot・Purviewを軸に、AIが扱う情報と利用状況を可視化。シャドーAI対策・DLP・秘密度ラベルの設計まで、AI活用を止めずに進めるためのガバナンスづくりを支援します。無料相談・簡易診断から。'

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: '/ai-governance' },
  robots: { index: false, follow: true },
  openGraph: {
    type: 'website',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: '/ai-governance',
    images: ['/images/ai-governance/hero-wide.jpg'],
  },
}

const CONTACT_HREF = '/contact?topic=ai-governance'

// 税込／税別はイースト株式会社に確認中（2026-12-11時点）
const PRICE_TAX_NOTE = '※内容・規模によりお見積りします。表示価格は［税込／税別：確認中］です。'

const problems = [
  'AIが見られる情報を把握できていますか？',
  'リスクのある情報や共有に気づけていますか？',
  'AI利用の判断基準を共有できていますか？',
  'リスクの兆候を継続的に確認できていますか？',
]

const themes = ['シャドーAI対策', 'データ損失防止（DLP）', '秘密度ラベルの設計', 'AIへの入力内容の検知', 'Copilotが参照できる範囲の整理']

const before = [
  'AIが何を参照しているか分からない',
  '漏えいに気づくのは、事故が起きた後',
  '使ってよいかの判断が人によって違う',
  '設定したきり、誰も見直していない',
]
const after = [
  'AIが参照できる情報と範囲が見えている',
  'リスクのある共有や入力を、兆候の段階で検知',
  '全社で共通の判断基準がある',
  'ログとアラートを継続的に確認し、改善している',
]

const steps = [
  { no: 1, title: '知る', sub: '現状診断・PoC', text: 'AIが参照する情報と、ファイルの共有状態を可視化します。', img: '/images/ai-governance/step1.jpg' },
  { no: 2, title: '設計する', sub: '方針・設計支援', text: '秘密度ラベル、ポリシー、監視の仕組みを設計します。', img: '/images/ai-governance/step2.jpg' },
  { no: 3, title: '回す', sub: '運用・伴走支援', text: 'ログとアラートを確認し、改善を提案します。', img: '/images/ai-governance/step3.jpg' },
]

const reasons = [
  { icon: Briefcase, title: '既存投資を活かす', text: '新規製品ありきではなく、保有ライセンスと既存機能から最適化。' },
  { icon: ShieldCheck, title: '制御と監視を一体化', text: '設定して終わらず、ログ・アラートを継続的に確認。' },
  { icon: BarChart3, title: '小さく始めて高度化', text: '把握、判断、制御、監視、改善の順で段階的に前進。' },
]

type Plan = { name: string; badge?: { label: string; dark?: boolean }; note: string; prefix?: string; amount: string; unit: string }
const plans: Plan[] = [
  { name: '無料相談・簡易診断', note: 'まずは現状をお聞きし、課題を整理します', amount: '無料', unit: '' },
  { name: '検証PoC', badge: { label: 'スタンダード' }, note: '秘密度ラベル・DLP・監査を使った基本のデータ保護を、ハンズオンで検証', amount: '30', unit: '万円' },
  { name: '検証PoC', badge: { label: 'アドバンス', dark: true }, note: 'スタンダードに高度なリスク管理と監査を加え、より幅広く検証', amount: '50', unit: '万円' },
  { name: '設計支援', note: 'ラベル・ポリシー・監視の設計', amount: '200', unit: '万円〜' },
  { name: '継続サポート', note: 'ログ・アラートの確認と改善提案', prefix: '月', amount: '80', unit: '万円〜' },
]

const faqs = [
  {
    q: 'Copilotは秘密度ラベルを考慮して回答しますか？',
    a: 'はい。Copilotは、利用者本人がアクセスできる情報だけを使って回答します。秘密度ラベルやアクセス権で閲覧できないファイルは、回答の材料になりません。',
  },
  {
    q: 'Copilotに入力した機密情報は、AIの学習に使われますか？',
    a: 'Microsoft 365 Copilotでは、入力内容と回答は組織のデータ保護ポリシーの対象として扱われ、基盤モデルの学習には使われません。ただし、他のAIサービスは仕様が異なるため、サービスごとの確認が必要です。',
  },
  {
    q: 'シャドーAI対策はできますか？',
    a: 'はい。Microsoft Purviewには、未承認のAIサービスへの貼り付けやファイルのアップロードを検知・制御する仕組みがあります。',
  },
  {
    q: 'ChatGPTやGeminiへの貼り付けを制御できますか？',
    a: 'ブラウザからの利用など、一定の条件下で可能です。未承認AIサービスの利用状況の可視化と、アップロード・貼り付けの制御を組み合わせることで、リスクを下げられます。',
  },
  {
    q: 'DLPで情報漏えいを完全に防げますか？',
    a: 'いいえ、完全に防げるわけではありません。メール送信やファイル共有、Webへのアップロードは制御できますが、業務への影響とのバランスを考えた設計が必要です。運用の開始時は、監査や警告から始めるケースが多くあります。',
  },
  {
    q: 'コピー＆ペーストを禁止できますか？',
    a: '利用環境によります。Endpoint DLPを使えば、コピー・印刷・USB保存などの一部を制御できます。ただし、すべてのアプリケーションで同じレベルの制御ができるわけではありません。',
  },
]

const columns = [
  { slug: 'what-is-shadow-ai', title: 'シャドーAIとは何か？Microsoft Purviewで考える生成AIのリスクと対策' },
  { slug: 'microsoft-purview-introduction', title: 'Microsoft Purviewとは何か？企業が導入するメリットをわかりやすく解説' },
  { slug: 'information-leakage-control-defense', title: '【緊急コラム】情報漏洩が騒がれているいまできる「統制と防御」' },
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      name: 'AI・データガバナンス設計支援',
      serviceType: 'Microsoft 365 Copilot・Microsoft Purviewを用いたAIガバナンスの設計支援',
      provider: { '@type': 'Organization', name: 'イースト株式会社', url: 'https://www.est.co.jp/' },
      areaServed: 'JP',
      description: PAGE_DESCRIPTION,
      url: `${siteUrl}/ai-governance`,
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
}

function SectionLabel({ en, title }: { en: string; title: string }) {
  return (
    <div className="text-center">
      <p className="text-xs font-extrabold tracking-[0.2em] text-est-600">{en}</p>
      <h2 className="mt-2 text-2xl font-black leading-snug md:text-[34px]">{title}</h2>
    </div>
  )
}

// AI問い合わせbot（イースト株式会社で作成中）を置く位置の仮枠。bot が用意できたら差し替える
function BotSlot() {
  return (
    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 border-dashed border-est-200 bg-est-50 px-6 py-5">
      <p className="text-[15px] text-est-700">
        <MessageCircleQuestion size={18} className="mr-1.5 inline -translate-y-px" />
        <b>解決しない疑問は、AIアシスタントに質問</b>
        <span className="ml-2 text-xs text-slate-500">（AI問い合わせbot・設置予定）</span>
      </p>
    </div>
  )
}

export default function AiGovernancePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* ファーストビュー */}
      <section className="relative overflow-hidden bg-est-950 text-white">
        <Image
          src="/images/ai-governance/hero-wide.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[75%_center] lg:object-right"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#0b1d39_0%,rgba(11,29,57,.9)_32%,rgba(11,29,57,.45)_55%,rgba(11,29,57,.05)_80%)] max-lg:bg-none max-lg:bg-[rgba(11,29,57,.8)]" />
        <div className="container-x relative py-20 md:py-28">
          <div className="max-w-[560px]">
            <span className="inline-flex rounded-full border border-blue-300/50 px-4 py-1.5 text-sm font-medium text-blue-200">
              AI・データガバナンス設計支援
            </span>
            <h1 className="mt-6 text-3xl font-black leading-snug md:text-[46px] md:leading-[1.4]">
              「守る」だけの統制から、
              <br />
              AI活用を前に進める
              <br />
              ガバナンスへ。
            </h1>
            <p className="mt-6 text-base leading-relaxed text-blue-50/90 md:text-[17px]">
              Microsoft 365 Copilot・Purviewを軸に、AIが扱う情報と利用状況を可視化。リスクを早期に捉え、適切に統制・運用できる環境づくりを支援します。
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Link href={CONTACT_HREF} className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-bold text-est-950 transition hover:bg-blue-50">
                無料相談・簡易診断から <ArrowRight size={18} />
              </Link>
              <a href="#price" className="rounded-full border border-white/50 px-6 py-[15px] text-[15px] font-medium text-white transition hover:bg-white/10">
                料金を見る
              </a>
            </div>
            <p className="mt-5 text-[13px] text-blue-300">既存のMicrosoft 365投資を優先活用します</p>
          </div>
        </div>
      </section>

      {/* 課題提起 */}
      <section className="bg-[#f5f8fc]">
        <div className="container-x py-20 md:py-[104px]">
          <SectionLabel en="PROBLEM" title="そのAI、本当に管理できていますか？" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {problems.map((p, i) => (
              <div key={p} className="rounded-2xl bg-white px-6 py-8 shadow-sm">
                <p className="text-[28px] font-extrabold text-est-600">{String(i + 1).padStart(2, '0')}</p>
                <p className="mt-3 text-[17px] font-bold leading-relaxed">{p}</p>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-12 max-w-3xl text-center text-[17px] leading-loose text-slate-700">
            問題が起きてから対処するのではなく、リスクの段階で気づき、判断する。
            <br className="hidden md:block" />
            未然に対応できるからこそ、AI活用を止めずに前へ進められます。
          </p>
        </div>
      </section>

      {/* 主な支援テーマ */}
      <section className="bg-est-950 text-white">
        <div className="container-x flex flex-wrap items-center justify-center gap-x-8 gap-y-4 py-10">
          <p className="text-[15px] font-bold text-blue-300">主な支援テーマ</p>
          <ul className="flex flex-wrap justify-center gap-2.5">
            {themes.map((t) => (
              <li key={t} className="rounded-full border border-blue-300/40 px-[18px] py-2 text-sm">{t}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Before / After */}
      <section className="bg-white">
        <div className="container-x py-20 md:py-[104px]">
          <h2 className="text-center text-2xl font-black leading-snug md:text-[34px]">
            <span className="text-lg font-bold text-slate-500 md:text-xl">問題への事後対応から、</span>
            <br />
            リスクを先読みし、先手を打てる状態へ。
          </h2>
          <div className="mt-12 flex flex-col items-stretch gap-6 md:flex-row">
            <div className="flex-1 rounded-[20px] border border-slate-200 bg-slate-50 p-8 md:p-9">
              <p className="text-sm font-extrabold tracking-[0.15em] text-slate-500">BEFORE</p>
              <p className="mb-5 mt-1 text-xl font-bold text-slate-600">起きてから対処する</p>
              <ul className="list-disc space-y-2.5 pl-5 text-slate-600">
                {before.map((b) => <li key={b}>{b}</li>)}
              </ul>
            </div>
            <div className="flex items-center justify-center text-est-600 md:w-14">
              <ArrowRight size={40} className="max-md:rotate-90" aria-hidden="true" />
            </div>
            <div className="flex-1 rounded-[20px] bg-est-600 p-8 text-white md:p-9">
              <p className="text-sm font-extrabold tracking-[0.15em] text-blue-200">AFTER</p>
              <p className="mb-5 mt-1 text-xl font-bold">先に気づき、先に手を打つ</p>
              <ul className="list-disc space-y-2.5 pl-5">
                {after.map((a) => <li key={a}>{a}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 支援の流れ */}
      <section id="steps" className="bg-[#f5f8fc]">
        <div className="container-x py-20 md:py-[104px]">
          <SectionLabel en="STEPS" title="支援の流れ" />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.no} className="overflow-hidden rounded-[20px] bg-white shadow-sm">
                <div className="relative h-[200px]">
                  <Image src={s.img} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                </div>
                <div className="p-7">
                  <p className="text-sm font-extrabold tracking-[0.1em] text-est-600">STEP {s.no}</p>
                  <h3 className="mt-1 text-[28px] font-black">{s.title}</h3>
                  <p className="mt-1 font-bold text-est-600">{s.sub}</p>
                  <p className="mt-3 text-slate-600">{s.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 選ばれる理由 */}
      <section className="bg-white">
        <div className="container-x py-20 md:py-[104px]">
          <SectionLabel en="REASONS" title="選ばれる理由" />
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {reasons.map((r) => (
              <div key={r.title}>
                <span className="grid h-14 w-14 place-items-center rounded-[14px] bg-est-50 text-est-600">
                  <r.icon size={28} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-bold">{r.title}</h3>
                <p className="mt-2 text-slate-600">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 料金の目安 */}
      <section id="price" className="scroll-mt-20 bg-[#f5f8fc]">
        <div className="mx-auto max-w-[960px] px-4 py-20 sm:px-6 md:py-[104px]">
          <SectionLabel en="PRICE" title="料金の目安" />
          <div className="mt-10 overflow-hidden rounded-[20px] bg-white shadow-sm">
            {plans.map((p, i) => (
              <div
                key={`${p.name}-${i}`}
                className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-slate-200 px-6 py-6 last:border-b-0 md:px-8"
              >
                <div className="min-w-0 flex-1 basis-[420px]">
                  <p className="text-lg font-bold">
                    {p.name}
                    {p.badge && (
                      <span className={`ml-3 rounded-md px-2 py-0.5 text-sm ${p.badge.dark ? 'bg-est-950 text-white' : 'bg-est-50 text-est-600'}`}>
                        {p.badge.label}
                      </span>
                    )}
                  </p>
                  <p className="mt-0.5 text-sm text-slate-500">{p.note}</p>
                </div>
                <p className={`text-[26px] font-black ${p.unit ? '' : 'text-est-600'}`}>
                  {p.prefix && <span className="text-base">{p.prefix}</span>}
                  {p.amount}
                  {p.unit && <span className="text-base">{p.unit}</span>}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[13px] text-slate-500">{PRICE_TAX_NOTE}</p>
        </div>
      </section>

      {/* よくある質問 */}
      <section id="faq" className="bg-white">
        <div className="mx-auto max-w-[880px] px-4 py-20 sm:px-6 md:py-[104px]">
          <SectionLabel en="FAQ" title="よくある質問" />
          <div className="mt-10 space-y-3">
            {faqs.map((f, i) => (
              <details key={f.q} open={i === 0} className="group rounded-2xl border border-slate-200 px-6 py-5">
                <summary className="flex cursor-pointer list-none justify-between gap-4 text-[17px] font-bold [&::-webkit-details-marker]:hidden">
                  <span>
                    <span className="mr-2.5 text-est-600">Q</span>
                    {f.q}
                  </span>
                  <Plus size={22} className="shrink-0 text-est-600 transition group-open:rotate-45" aria-hidden="true" />
                </summary>
                <p className="mt-3 leading-relaxed text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
          <BotSlot />
        </div>
      </section>

      {/* 関連コラム */}
      <section className="bg-[#f5f8fc]">
        <div className="container-x py-20">
          <h2 className="text-2xl font-black md:text-[28px]">関連コラム</h2>
          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {columns.map((c) => (
              <Link
                key={c.slug}
                href={`/blog/${c.slug}`}
                className="block rounded-2xl bg-white p-7 shadow-sm transition hover:shadow-md"
              >
                <p className="text-[13px] font-bold text-est-600">AI・データガバナンス</p>
                <p className="mt-2 text-[17px] font-bold leading-relaxed text-slate-900">{c.title}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 最後のCTA */}
      <section className="relative overflow-hidden bg-est-950 text-white">
        <Image src="/images/ai-governance/cta.jpg" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-[rgba(11,29,57,.72)]" />
        <div className="relative mx-auto max-w-[900px] px-4 py-24 text-center sm:px-6 md:py-28">
          <p className="font-medium text-blue-200">Microsoft 365 / Copilotをご利用・ご検討中の企業へ</p>
          <h2 className="mt-3 text-[28px] font-black leading-snug md:text-[38px] md:leading-[1.5]">
            まずは「AIに何が見えるか」を
            <br />
            知ることから。
          </h2>
          <p className="mt-5 text-[17px] text-blue-50/90">簡易診断・PoC・設計・運用まで、現在地に合わせて支援します。</p>
          <Link
            href={CONTACT_HREF}
            className="mt-9 inline-flex items-center gap-2 rounded-full bg-white px-12 py-[18px] text-[17px] font-bold text-est-950 transition hover:bg-blue-50"
          >
            お問い合わせ <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  )
}
