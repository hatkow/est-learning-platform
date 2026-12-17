import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Award,
  BarChart3,
  Bot,
  Briefcase,
  Building2,
  CalendarClock,
  ClipboardList,
  Eye,
  FileSearch,
  FileText,
  FileWarning,
  GraduationCap,
  Handshake,
  Headphones,
  MessageCircleQuestion,
  Plus,
  Scale,
  Send,
  ShieldCheck,
  Tags,
  Users,
} from 'lucide-react'
import { siteUrl } from '@/lib/site'

// AI・データガバナンス設計支援のLP（2026年12月〜）。
// 原稿はイースト株式会社のご回答（2026-12-08）、デザインはマーブルのデザイン案 v1 が元。
// 画像は public/images/ai-governance/ のAI生成画像（Higgsfieldで生成）。
//
// v2（2026-12-17）：マーブルのディレクション（不足コンテンツの洗い出し）を反映して増補。
// 追加した主なもの：Copilotの情報露出の具体例（図解）、仕組み×人・ルールの図解、成熟度の階段図、
// ライセンス別にできること、無料診断の流れ、支援体制・実績、プランごとの期間・成果物、検討者向けFAQ。
//
// 先方の確認が済むまでは「確認用」：
// - 検索エンジンに出さない（robots: noindex）。sitemap・ナビにも載せていない
// - 黄色の点線枠（<Tbd>・<TbdBlock>）は、イースト株式会社に確認が必要な箇所。
//   kind="fact" は先方しか持っていない情報（実績・期間など）の仮置き、kind="draft" はマーブルが書き足した原稿案。
//   確認が済んだら枠を外して本文にする。数字・事例を推測で埋めないこと
// - 料金の税込／税別が未確定（PRICE_TAX_NOTE）
// - AI問い合わせbotの枠は位置の仮置き（BotSlot）
// 公開時に、上記と ReviewBanner の削除、関連コラム3本の記事末尾からの導線をまとめて対応する。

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

/* ------------------------------------------------------------------ */
/* 確認用の目印（公開前に外す）                                          */
/* ------------------------------------------------------------------ */

type TbdKind = 'fact' | 'draft'
const TBD_LABEL: Record<TbdKind, string> = { fact: '要確認', draft: '追加案' }

/** 文中の仮置き。先方に埋めてもらう値や、確認が必要な表現 */
function Tbd({ children, kind = 'fact' }: { children: React.ReactNode; kind?: TbdKind }) {
  return (
    <span className="rounded border border-dashed border-amber-400 bg-amber-50 px-1 text-amber-900">
      <span className="mr-1 text-[10px] font-bold text-amber-600">{TBD_LABEL[kind]}</span>
      {children}
    </span>
  )
}

/** ブロック単位の仮置き。枠ごと先方の確認対象 */
function TbdBlock({ children, kind = 'draft', note, className = '' }: { children: React.ReactNode; kind?: TbdKind; note?: string; className?: string }) {
  return (
    <div className={`relative rounded-[22px] border-2 border-dashed border-amber-400 p-1.5 ${className}`}>
      <span className="absolute -top-3 left-5 z-10 rounded-full bg-amber-400 px-3 py-0.5 text-[11px] font-bold text-amber-950">
        {TBD_LABEL[kind]}
        {note && <span className="ml-1 font-medium">｜{note}</span>}
      </span>
      {children}
    </div>
  )
}

function ReviewBanner() {
  return (
    <div className="border-b border-amber-300 bg-amber-50">
      <p className="container-x py-3 text-center text-[13px] leading-relaxed text-amber-900">
        <b>確認用ページです（検索エンジンには表示されません）。</b>
        黄色の点線枠は、ご確認いただきたい箇所です。「要確認」＝御社の情報が必要な箇所、「追加案」＝マーブルが書き足した原稿案です。
      </p>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* 原稿                                                                */
/* ------------------------------------------------------------------ */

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

// 「選ばれる理由」の「把握、判断、制御、監視、改善」を階段図にしたもの
const maturity = ['把握', '判断', '制御', '監視', '改善']

const steps = [
  {
    no: 1,
    title: '知る',
    sub: '現状診断・PoC',
    text: 'AIが参照する情報と、ファイルの共有状態を可視化します。',
    img: '/images/ai-governance/step1.jpg',
    stages: '把握',
    period: '4〜6週間',
    output: '現状診断レポート、PoC結果報告',
  },
  {
    no: 2,
    title: '設計する',
    sub: '方針・設計支援',
    text: '秘密度ラベル、ポリシー、監視の仕組みを設計します。',
    img: '/images/ai-governance/step2.jpg',
    stages: '判断・制御',
    period: '2〜3か月',
    output: 'ラベル体系・DLPポリシーの設計書、運用ルール',
  },
  {
    no: 3,
    title: '回す',
    sub: '運用・伴走支援',
    text: 'ログとアラートを確認し、改善を提案します。',
    img: '/images/ai-governance/step3.jpg',
    stages: '監視・改善',
    period: '月次で継続',
    output: '月次レポート、改善提案',
  },
]

// ライセンス別にできること。2026-12時点のマーブルの理解で作った下書き（イースト株式会社の確認が必要）。
// Microsoftのライセンス体系は改定が多いので、公開前に必ず最新の情報で確認すること。
type Mark = 'yes' | 'part' | 'no'
const licenseRows: { feature: string; e3: Mark; e5: Mark }[] = [
  { feature: '秘密度ラベル（手動での付与）', e3: 'yes', e5: 'yes' },
  { feature: '秘密度ラベルの自動付与', e3: 'no', e5: 'yes' },
  { feature: 'DLP（メール・SharePoint・OneDrive）', e3: 'yes', e5: 'yes' },
  { feature: 'DLP（Teamsのチャット・端末の操作）', e3: 'no', e5: 'yes' },
  { feature: 'AIの利用状況の可視化（シャドーAIを含む）', e3: 'part', e5: 'yes' },
  { feature: '監査ログの長期保存・詳細な調査', e3: 'part', e5: 'yes' },
  { feature: 'インサイダーリスクの検知', e3: 'no', e5: 'yes' },
]
const MARK: Record<Mark, { label: string; className: string }> = {
  yes: { label: '○', className: 'text-est-600' },
  part: { label: '△', className: 'text-amber-600' },
  no: { label: '—', className: 'text-slate-400' },
}

const diagnosisFlow = [
  { icon: Send, title: 'お申し込み', text: 'フォームから。ご利用中のライセンスが分かれば併せてお知らせください', time: '1分' },
  { icon: Headphones, title: 'ヒアリング', text: 'Copilotの導入状況、ファイル共有の運用、気になっているリスクをお聞きします', time: 'オンライン60分程度' },
  { icon: FileSearch, title: '簡易診断の結果報告', text: '優先して手を打つべきリスクと、進め方の選択肢をお伝えします', time: '後日' },
]

const reasons = [
  { icon: Briefcase, title: '既存投資を活かす', text: '新規製品ありきではなく、保有ライセンスと既存機能から最適化。' },
  { icon: ShieldCheck, title: '制御と監視を一体化', text: '設定して終わらず、ログ・アラートを継続的に確認。' },
  { icon: BarChart3, title: '小さく始めて高度化', text: '把握、判断、制御、監視、改善の順で段階的に前進。' },
]

// イースト株式会社の公開情報（https://www.est.co.jp/company/overview/ 、2025年5月時点）
const companyFacts = [
  { icon: Building2, label: '設立', value: '1985年' },
  { icon: Users, label: '社員数', value: '120名', sub: '2025年5月現在' },
  { icon: Handshake, label: '主要株主', value: '日本マイクロソフト株式会社', sub: 'ほか、役員・社員持株会など' },
  { icon: Award, label: '認証', value: 'プライバシーマーク' },
]

type Plan = { name: string; badge?: { label: string; dark?: boolean }; note: string; prefix?: string; amount: string; unit: string; period: string; output: string }
const plans: Plan[] = [
  { name: '無料相談・簡易診断', note: 'まずは現状をお聞きし、課題を整理します', amount: '無料', unit: '', period: 'オンライン60分程度', output: '優先すべきリスクと進め方のご提案' },
  { name: '検証PoC', badge: { label: 'スタンダード' }, note: '秘密度ラベル・DLP・監査を使った基本のデータ保護を、ハンズオンで検証', amount: '30', unit: '万円', period: '4週間程度', output: '検証結果報告書' },
  { name: '検証PoC', badge: { label: 'アドバンス', dark: true }, note: 'スタンダードに高度なリスク管理と監査を加え、より幅広く検証', amount: '50', unit: '万円', period: '6週間程度', output: '検証結果報告書、導入方針の提案' },
  { name: '設計支援', note: 'ラベル・ポリシー・監視の設計', amount: '200', unit: '万円〜', period: '2〜3か月', output: '設計書一式、運用ルール' },
  { name: '継続サポート', note: 'ログ・アラートの確認と改善提案', prefix: '月', amount: '80', unit: '万円〜', period: '月次', output: '月次レポート、改善提案' },
]

// 先方確認済みのFAQ（2026-12-08）。構造化データ（FAQPage）にはこちらだけを載せる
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

// 検討・稟議の段階で聞かれる質問の追加案（マーブル、2026-12-17）。回答はイースト株式会社の確認が必要。
// 確認が済んだら faqs に移す（＝構造化データにも載る）
const draftFaqs = [
  {
    q: 'どれくらいの期間がかかりますか？',
    a: '簡易診断はオンラインのヒアリング1回、PoCは4〜6週間、設計支援は2〜3か月が目安です。対象の範囲や部門数によって変わりますので、簡易診断の際にお伝えします。',
  },
  {
    q: 'どのライセンスが必要ですか？E3でも対応できますか？',
    a: 'はい、E3でも対応できます。秘密度ラベルの手動付与や、メール・SharePoint・OneDriveのDLPから始められます。自動付与や端末の操作の制御などはE5（またはE5 Compliance）が必要です。ご利用中のライセンスで何ができるかを、簡易診断で整理します。',
  },
  {
    q: '一部だけ依頼することはできますか？',
    a: 'はい。秘密度ラベルは設計済みでDLPだけ見直したい、といった途中からのご依頼にも対応します。現在地に合わせて、必要なところからご支援します。',
  },
  {
    q: '秘密保持契約（NDA）は結べますか？',
    a: 'はい。ヒアリングの前に締結することも可能です。',
  },
  {
    q: '支援の後は、自社で運用できるようになりますか？',
    a: 'はい。設計の考え方や運用の手順を、御社のご担当者に引き継ぐことを前提に進めます。社員向けの研修と組み合わせることもできます。',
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

/* ------------------------------------------------------------------ */
/* 部品                                                                */
/* ------------------------------------------------------------------ */

function SectionLabel({ en, title, lead }: { en: string; title: React.ReactNode; lead?: React.ReactNode }) {
  return (
    <div className="text-center">
      <p className="text-xs font-extrabold tracking-[0.2em] text-est-600">{en}</p>
      <h2 className="mt-2 text-2xl font-black leading-snug md:text-[34px]">{title}</h2>
      {lead && <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-slate-600">{lead}</p>}
    </div>
  )
}

/** ページ途中の小さな問い合わせ導線 */
function CtaBand({ text }: { text: string }) {
  return (
    <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl bg-est-950 px-7 py-6 text-white sm:flex-row">
      <p className="text-center font-bold sm:text-left">{text}</p>
      <Link href={CONTACT_HREF} className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-7 py-3 font-bold text-est-950 transition hover:bg-blue-50">
        無料相談・簡易診断を申し込む <ArrowRight size={16} />
      </Link>
    </div>
  )
}

/** 図解の矢印（横並びでは右向き、縦積みでは下向き） */
function FlowArrow() {
  return (
    <div className="flex items-center justify-center text-est-300" aria-hidden="true">
      <ArrowRight size={28} className="max-md:rotate-90" />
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

function FaqItem({ q, a, open }: { q: string; a: string; open?: boolean }) {
  return (
    <details open={open} className="group rounded-2xl border border-slate-200 bg-white px-6 py-5">
      <summary className="flex cursor-pointer list-none justify-between gap-4 text-[17px] font-bold [&::-webkit-details-marker]:hidden">
        <span>
          <span className="mr-2.5 text-est-600">Q</span>
          {q}
        </span>
        <Plus size={22} className="shrink-0 text-est-600 transition group-open:rotate-45" aria-hidden="true" />
      </summary>
      <p className="mt-3 leading-relaxed text-slate-600">{a}</p>
    </details>
  )
}

/* ------------------------------------------------------------------ */
/* ページ                                                              */
/* ------------------------------------------------------------------ */

export default function AiGovernancePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <ReviewBanner />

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
            <ul className="mt-7 flex flex-wrap gap-2 text-[13px] text-blue-200">
              <li className="rounded-full bg-white/10 px-3 py-1">既存のMicrosoft 365投資を優先活用</li>
              <li className="rounded-full bg-white/10 px-3 py-1">1985年設立・プライバシーマーク取得</li>
            </ul>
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

          {/* 図解：Copilotで情報が見えてしまう仕組み */}
          <TbdBlock kind="draft" note="具体例の図解" className="mt-16">
            <div className="rounded-2xl bg-white p-6 shadow-sm md:p-10">
              <p className="text-center text-sm font-bold text-est-600">例えば、こんなことが起こりえます</p>
              <div className="mt-7 grid gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:gap-4">
                <div className="rounded-xl bg-slate-50 p-6 text-center">
                  <FileWarning size={36} className="mx-auto text-slate-500" aria-hidden="true" />
                  <p className="mt-3 font-bold">共有範囲が「全員」のまま残った人事評価のファイル</p>
                  <p className="mt-1 text-sm text-slate-500">作成者が共有設定を見直さないまま、数年が経過</p>
                </div>
                <FlowArrow />
                <div className="rounded-xl bg-est-50 p-6 text-center">
                  <Bot size={36} className="mx-auto text-est-600" aria-hidden="true" />
                  <p className="mt-3 font-bold">社員がCopilotに質問</p>
                  <p className="mt-1 text-sm text-slate-600">「来期の昇格候補について教えて」</p>
                </div>
                <FlowArrow />
                <div className="rounded-xl bg-red-50 p-6 text-center">
                  <AlertTriangle size={36} className="mx-auto text-red-500" aria-hidden="true" />
                  <p className="mt-3 font-bold text-red-700">閲覧できるファイルをもとに、Copilotが回答</p>
                  <p className="mt-1 text-sm text-slate-600">本来見せるべきでない情報が、回答に含まれてしまう</p>
                </div>
              </div>
              <div className="mt-7 rounded-xl border border-est-100 bg-[#f5f8fc] px-6 py-5 text-center leading-relaxed">
                <p className="font-bold text-est-700">Copilotは、アクセス権を守って回答します。問題は、アクセス権そのものが広すぎること。</p>
                <p className="mt-1 text-sm text-slate-600">だからこそ、AIを使い始める前後に「AIに何が見えるか」を把握しておく必要があります。</p>
              </div>
            </div>
          </TbdBlock>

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

      {/* 図解：仕組み × 人・ルール */}
      <section className="bg-[#f5f8fc]">
        <div className="container-x py-20 md:py-[104px]">
          <TbdBlock kind="draft" note="支援範囲に含めてよいか">
            <div className="rounded-2xl px-2 py-8 md:px-8">
              <SectionLabel
                en="APPROACH"
                title={<>ツールの設定だけでは、<br className="sm:hidden" />ガバナンスは回りません。</>}
                lead="AIを安心して使い続けるには、「仕組み」と「人・ルール」の両方が必要です。設定と、社内への浸透を一体で支援します。"
              />
              <div className="mt-12 grid items-stretch gap-4 md:grid-cols-[1fr_auto_1fr]">
                <div className="rounded-2xl bg-white p-7 shadow-sm">
                  <p className="text-sm font-extrabold tracking-[0.1em] text-est-600">仕組みで守る</p>
                  <p className="mt-1 text-xl font-black">技術的な対策</p>
                  <ul className="mt-5 space-y-3">
                    {[
                      { icon: Tags, t: '秘密度ラベルで、情報の重要度を区別' },
                      { icon: ShieldCheck, t: 'DLPで、持ち出しや外部AIへの貼り付けを制御' },
                      { icon: Eye, t: 'AIの利用状況とシャドーAIを可視化' },
                      { icon: Activity, t: '監査ログ・アラートで、兆候を継続的に確認' },
                    ].map(({ icon: Icon, t }) => (
                      <li key={t} className="flex items-start gap-3">
                        <Icon size={20} className="mt-0.5 shrink-0 text-est-600" aria-hidden="true" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex items-center justify-center" aria-hidden="true">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-est-600 text-white">
                    <Plus size={26} />
                  </span>
                </div>
                <div className="rounded-2xl bg-white p-7 shadow-sm">
                  <p className="text-sm font-extrabold tracking-[0.1em] text-est-600">人とルールで守る</p>
                  <p className="mt-1 text-xl font-black">組織的な対策</p>
                  <ul className="mt-5 space-y-3">
                    {[
                      { icon: Scale, t: 'AI利用ガイドラインの策定を支援' },
                      { icon: ClipboardList, t: '「使ってよい・いけない」の判断基準を整理' },
                      { icon: GraduationCap, t: '社員向けのAIリテラシー研修' },
                      { icon: Users, t: '迷ったときの相談ルートと、見直しの体制づくり' },
                    ].map(({ icon: Icon, t }) => (
                      <li key={t} className="flex items-start gap-3">
                        <Icon size={20} className="mt-0.5 shrink-0 text-est-600" aria-hidden="true" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="mx-auto mt-6 max-w-xl rounded-2xl bg-est-950 px-6 py-5 text-center text-white">
                <p className="text-sm text-blue-200">両輪がそろって</p>
                <p className="mt-1 text-lg font-black md:text-xl">AIを安心して使い続けられる組織へ</p>
              </div>
              <p className="mt-5 text-center text-sm text-slate-600">
                研修は、
                <Link href="/business" className="font-bold text-est-600 hover:underline">AI・Power Platformスクールの法人向け研修</Link>
                と組み合わせてご提供できます。
              </p>
            </div>
          </TbdBlock>
        </div>
      </section>

      {/* 支援の流れ */}
      <section id="steps" className="bg-white">
        <div className="container-x py-20 md:py-[104px]">
          <SectionLabel en="STEPS" title="支援の流れ" lead="把握から改善までの5段階を、3つのステップで段階的に進めます。" />

          {/* 図解：成熟度の階段 */}
          <div className="mx-auto mt-12 max-w-3xl" role="img" aria-label="把握、判断、制御、監視、改善の5段階。STEP1が把握、STEP2が判断と制御、STEP3が監視と改善">
            <div className="flex h-44 items-end gap-2 md:h-52 md:gap-3">
              {maturity.map((m, i) => (
                <div
                  key={m}
                  className="flex flex-1 items-start justify-center rounded-t-xl pt-3 text-sm font-bold text-white md:text-base"
                  style={{ height: `${36 + i * 16}%`, backgroundColor: ['#93b4e6', '#6b96d9', '#3f74c7', '#2557a8', '#123a78'][i] }}
                >
                  {m}
                </div>
              ))}
            </div>
            <div className="mt-2 grid grid-cols-5 gap-2 text-center text-xs font-bold md:gap-3 md:text-sm">
              <div className="col-span-1 rounded-lg bg-est-50 py-2 text-est-700">STEP 1<br />知る</div>
              <div className="col-span-2 rounded-lg bg-est-50 py-2 text-est-700">STEP 2<br />設計する</div>
              <div className="col-span-2 rounded-lg bg-est-50 py-2 text-est-700">STEP 3<br />回す</div>
            </div>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.no} className="flex flex-col overflow-hidden rounded-[20px] bg-[#f5f8fc]">
                <div className="relative h-[180px]">
                  <Image src={s.img} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <p className="text-sm font-extrabold tracking-[0.1em] text-est-600">STEP {s.no}｜{s.stages}</p>
                  <h3 className="mt-1 text-[28px] font-black">{s.title}</h3>
                  <p className="mt-1 font-bold text-est-600">{s.sub}</p>
                  <p className="mt-3 text-slate-600">{s.text}</p>
                  <dl className="mt-5 space-y-2 border-t border-slate-200 pt-4 text-sm">
                    <div className="flex gap-2">
                      <dt className="flex shrink-0 items-center gap-1 font-bold text-slate-700"><CalendarClock size={15} aria-hidden="true" />期間の目安</dt>
                      <dd><Tbd>{s.period}</Tbd></dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="flex shrink-0 items-center gap-1 font-bold text-slate-700"><FileText size={15} aria-hidden="true" />成果物</dt>
                      <dd><Tbd>{s.output}</Tbd></dd>
                    </div>
                  </dl>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ライセンス別にできること */}
      <section className="bg-[#f5f8fc]">
        <div className="mx-auto max-w-[960px] px-4 py-20 sm:px-6 md:py-[104px]">
          <SectionLabel
            en="LICENSE"
            title="お使いのライセンスで、どこまでできる？"
            lead="できることは、Microsoft 365のライセンス構成によって変わります。ご利用中の環境で、どこから始められるかを整理します。"
          />
          <TbdBlock kind="fact" note="内容の正確性（ライセンス体系は改定が多いため）" className="mt-10">
            <div className="overflow-x-auto rounded-2xl bg-white shadow-sm">
              <table className="w-full min-w-[520px] text-left">
                <thead>
                  <tr className="border-b border-slate-200 text-sm">
                    <th className="px-6 py-4 font-bold text-slate-500">できること</th>
                    <th className="w-28 px-4 py-4 text-center font-bold">E3</th>
                    <th className="w-44 px-4 py-4 text-center font-bold">E5<span className="block text-[11px] font-medium text-slate-500">（E5 Compliance含む）</span></th>
                  </tr>
                </thead>
                <tbody>
                  {licenseRows.map((r) => (
                    <tr key={r.feature} className="border-b border-slate-100 last:border-b-0">
                      <td className="px-6 py-4">{r.feature}</td>
                      {[r.e3, r.e5].map((m, i) => (
                        <td key={i} className={`px-4 py-4 text-center text-xl font-black ${MARK[m].className}`}>
                          <span aria-label={{ yes: '対応', part: '一部対応', no: '非対応' }[m]}>{MARK[m].label}</span>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="border-t border-slate-100 px-6 py-4 text-[13px] text-slate-500">
                ○ 対応　△ 一部対応　— 追加のライセンスが必要。E3でも、秘密度ラベルの手動付与や、メール・SharePoint・OneDriveのDLPから始められます。Business Premiumなど、その他のプランもご相談ください。
              </p>
            </div>
          </TbdBlock>
        </div>
      </section>

      {/* 無料相談・簡易診断の流れ */}
      <section className="bg-white">
        <div className="container-x py-20 md:py-[104px]">
          <SectionLabel en="FREE CHECK" title="無料相談・簡易診断の流れ" lead="まずは現状をお聞きするところから。ご相談だけでもかまいません。" />
          <TbdBlock kind="fact" note="所要時間・進め方" className="mt-12">
            <div className="grid gap-3 rounded-2xl bg-white p-4 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:gap-4 md:p-6">
              {diagnosisFlow.map((f, i) => (
                <div key={f.title} className="contents">
                  {i > 0 && <FlowArrow />}
                  <div className="rounded-2xl bg-[#f5f8fc] p-7 text-center">
                    <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-est-600 text-white">
                      <f.icon size={26} aria-hidden="true" />
                    </span>
                    <p className="mt-2 text-xs font-extrabold tracking-[0.1em] text-est-600">{String(i + 1).padStart(2, '0')}</p>
                    <p className="mt-1 text-lg font-black">{f.title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.text}</p>
                    <p className="mt-3 inline-block rounded-full bg-white px-3 py-1 text-xs font-bold text-est-700">{f.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </TbdBlock>
          <CtaBand text="ご相談だけでも大丈夫です。まずは現在地を確認しましょう。" />
        </div>
      </section>

      {/* 選ばれる理由 */}
      <section className="bg-[#f5f8fc]">
        <div className="container-x py-20 md:py-[104px]">
          <SectionLabel en="REASONS" title="選ばれる理由" />
          <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {reasons.map((r) => (
              <div key={r.title}>
                <span className="grid h-14 w-14 place-items-center rounded-[14px] bg-white text-est-600">
                  <r.icon size={28} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-bold">{r.title}</h3>
                <p className="mt-2 text-slate-600">{r.text}</p>
              </div>
            ))}
            <TbdBlock kind="draft">
              <div className="p-4">
                <span className="grid h-14 w-14 place-items-center rounded-[14px] bg-white text-est-600">
                  <GraduationCap size={28} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-bold">研修まで一貫して</h3>
                <p className="mt-2 text-slate-600">ルールを決めて終わりにせず、社員研修で現場への定着まで支援。</p>
              </div>
            </TbdBlock>
          </div>
        </div>
      </section>

      {/* 支援体制・実績 */}
      <section className="bg-white">
        <div className="container-x py-20 md:py-[104px]">
          <SectionLabel en="ABOUT US" title="支援体制・実績" />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {companyFacts.map((f) => (
              <div key={f.label} className="rounded-2xl bg-[#f5f8fc] px-6 py-7 text-center">
                <f.icon size={28} className="mx-auto text-est-600" aria-hidden="true" />
                <p className="mt-3 text-sm font-bold text-slate-500">{f.label}</p>
                <p className="mt-1 text-lg font-black leading-snug">{f.value}</p>
                {f.sub && <p className="mt-1 text-xs text-slate-500">{f.sub}</p>}
              </div>
            ))}
          </div>

          <TbdBlock kind="fact" note="実績の数字・資格・事例をご提供ください" className="mt-10">
            <div className="space-y-4 rounded-2xl p-4">
              <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl bg-[#f5f8fc] px-6 py-7 text-center">
                <p className="text-sm font-bold text-slate-500">AI・データガバナンスの支援実績</p>
                <p className="mt-1 text-2xl font-black"><Tbd>〇〇</Tbd>社</p>
              </div>
              <div className="rounded-2xl bg-[#f5f8fc] px-6 py-7 text-center">
                <p className="text-sm font-bold text-slate-500">Microsoftのパートナー認定</p>
                <p className="mt-1 text-lg font-black"><Tbd>認定の名称</Tbd></p>
              </div>
              <div className="rounded-2xl bg-[#f5f8fc] px-6 py-7 text-center">
                <p className="text-sm font-bold text-slate-500">Microsoft認定資格の保有者</p>
                <p className="mt-1 text-2xl font-black"><Tbd>〇〇</Tbd>名</p>
              </div>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
              {[1, 2].map((n) => (
                <div key={n} className="rounded-2xl border border-slate-200 bg-white p-6">
                  <p className="text-xs font-bold text-est-600">支援事例 {n}（企業名は匿名でも可）</p>
                  <p className="mt-2 font-bold"><Tbd>業種・従業員規模</Tbd></p>
                  <dl className="mt-3 space-y-1.5 text-sm text-slate-600">
                    <div><dt className="inline font-bold text-slate-700">課題：</dt><dd className="inline"><Tbd>例：Copilot導入前に、共有範囲の広すぎるファイルを把握したい</Tbd></dd></div>
                    <div><dt className="inline font-bold text-slate-700">支援：</dt><dd className="inline"><Tbd>例：簡易診断とPoC（スタンダード）</Tbd></dd></div>
                    <div><dt className="inline font-bold text-slate-700">成果：</dt><dd className="inline"><Tbd>例：対応すべきファイルを特定し、ラベル運用を開始</Tbd></dd></div>
                  </dl>
                </div>
              ))}
              </div>
            </div>
          </TbdBlock>
        </div>
      </section>

      {/* 料金の目安 */}
      <section id="price" className="scroll-mt-20 bg-[#f5f8fc]">
        <div className="mx-auto max-w-[1040px] px-4 py-20 sm:px-6 md:py-[104px]">
          <SectionLabel en="PRICE" title="料金の目安" />
          <div className="mt-10 overflow-hidden rounded-[20px] bg-white shadow-sm">
            {plans.map((p, i) => (
              <div
                key={`${p.name}-${i}`}
                className="grid gap-x-6 gap-y-3 border-b border-slate-200 px-6 py-6 last:border-b-0 md:grid-cols-[1fr_auto] md:px-8"
              >
                <div className="min-w-0">
                  <p className="text-lg font-bold">
                    {p.name}
                    {p.badge && (
                      <span className={`ml-3 rounded-md px-2 py-0.5 text-sm ${p.badge.dark ? 'bg-est-950 text-white' : 'bg-est-50 text-est-600'}`}>
                        {p.badge.label}
                      </span>
                    )}
                  </p>
                  <p className="mt-0.5 text-sm text-slate-500">{p.note}</p>
                  <dl className="mt-3 flex flex-wrap gap-x-6 gap-y-1.5 text-sm">
                    <div className="flex gap-1.5"><dt className="shrink-0 font-bold text-slate-700">期間</dt><dd><Tbd>{p.period}</Tbd></dd></div>
                    <div className="flex gap-1.5"><dt className="shrink-0 font-bold text-slate-700">成果物</dt><dd><Tbd>{p.output}</Tbd></dd></div>
                  </dl>
                </div>
                <p className={`self-center text-[26px] font-black md:text-right ${p.unit ? '' : 'text-est-600'}`}>
                  {p.prefix && <span className="text-base">{p.prefix}</span>}
                  {p.amount}
                  {p.unit && <span className="text-base">{p.unit}</span>}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[13px] text-slate-500">{PRICE_TAX_NOTE}</p>
          <CtaBand text="どのプランが合うか分からない場合も、簡易診断でご提案します。" />
        </div>
      </section>

      {/* よくある質問 */}
      <section id="faq" className="bg-white">
        <div className="mx-auto max-w-[880px] px-4 py-20 sm:px-6 md:py-[104px]">
          <SectionLabel en="FAQ" title="よくある質問" />
          <div className="mt-10 space-y-3">
            {faqs.map((f, i) => <FaqItem key={f.q} q={f.q} a={f.a} open={i === 0} />)}
          </div>
          <TbdBlock kind="draft" note="ご検討・稟議の段階の質問（回答をご確認ください）" className="mt-8">
            <div className="space-y-3 p-2 pt-4">
              {draftFaqs.map((f) => <FaqItem key={f.q} q={f.q} a={f.a} />)}
            </div>
          </TbdBlock>
          <BotSlot />
        </div>
      </section>

      {/* 情報収集中の方へ */}
      <section className="bg-[#f5f8fc]">
        <div className="container-x py-20">
          <h2 className="text-2xl font-black md:text-[28px]">まだ情報収集の段階の方へ</h2>
          <p className="mt-2 text-slate-600">AIのリスクと対策を、コラムで解説しています。</p>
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
          <TbdBlock kind="draft" note="資料ダウンロードを用意する場合" className="mt-8">
            <div className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-white p-6 sm:flex-row sm:items-center">
              <div className="flex items-start gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-est-50 text-est-600">
                  <ClipboardList size={24} aria-hidden="true" />
                </span>
                <div>
                  <p className="font-bold">資料：Copilot導入前に確認したい、AIガバナンスのチェックリスト</p>
                  <p className="mt-1 text-sm text-slate-600">無料会員登録で、PDFをダウンロードいただけます（準備中）。</p>
                </div>
              </div>
              <Link href="/register" className="shrink-0 rounded-full border border-est-600 px-6 py-2.5 text-sm font-bold text-est-600 transition hover:bg-est-50">
                無料会員登録
              </Link>
            </div>
          </TbdBlock>
        </div>
      </section>

      {/* 提供会社 */}
      <section className="bg-white">
        <div className="container-x flex flex-col items-center gap-6 py-14 text-center md:flex-row md:text-left">
          <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-est-950 text-white">
            <Building2 size={30} aria-hidden="true" />
          </span>
          <div className="flex-1">
            <p className="text-sm font-bold text-slate-500">本サービスの提供</p>
            <p className="mt-1 text-xl font-black">イースト株式会社</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              1985年設立。システム開発、DX推進の伴走支援、教育サービスなどを手がけ、Microsoft Power Platformの導入・内製化支援や、動画学習サービス「AI・Power Platformスクール」を運営しています。
            </p>
          </div>
          <a
            href="https://www.est.co.jp/company/overview/"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 rounded-full border border-slate-300 px-6 py-2.5 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
          >
            会社概要を見る
          </a>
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
