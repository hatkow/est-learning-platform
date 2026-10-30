import { inquirySources, INQUIRY_SOURCE_DETAIL_MAX } from '@/lib/inquirySource'

// お問い合わせフォーム共通の「何でお知りになりましたか」欄（任意）。理由は lib/inquirySource.ts 参照。
export default function InquirySourceFields({
  source,
  detail,
  onSourceChange,
  onDetailChange,
}: {
  source: string
  detail: string
  onSourceChange: (v: string) => void
  onDetailChange: (v: string) => void
}) {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <label className="block">
        <span className="mb-1.5 block text-sm font-bold text-slate-700">このサイトを何でお知りになりましたか（任意）</span>
        <select value={source} onChange={(e) => onSourceChange(e.target.value)} className="input">
          <option value="">選択してください</option>
          {inquirySources.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
      </label>
      <label className="block">
        <span className="mb-1.5 block text-sm font-bold text-slate-700">差し支えなければ詳しく（任意）</span>
        <input
          value={detail}
          onChange={(e) => onDetailChange(e.target.value)}
          maxLength={INQUIRY_SOURCE_DETAIL_MAX}
          className="input"
          placeholder="例：ChatGPTに研修会社を聞いた"
        />
      </label>
    </div>
  )
}
