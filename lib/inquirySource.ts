// お問い合わせフォームの「このサイトを何でお知りになりましたか」の選択肢。
//
// 【入れた理由】2026-10-30
// サイト経由の受注が出始めたが、問い合わせた人がどこから来たかを記録する仕組みが無かった。
// 検索（SEO）・AIの回答（ChatGPT等）・展示会・紹介のどれが効いているかを、
// 受注の振り返りで判断できるようにするため。AI経由かどうかは解析ツールでは
// 取りこぼしやすい（アプリ経由は参照元が残らない）ので、本人に聞くのが一番確実。
//
// 選択肢を変えると過去の回答と比べにくくなるので、変える場合は追加を基本にすること。
// 任意項目。未選択でも送信できる（送信の手間を増やして問い合わせを減らさないため）。

export const inquirySources = [
  'Google・Yahoo!などの検索',
  'ChatGPT・Copilot・GeminiなどのAI',
  '展示会・セミナー',
  '知人・取引先からの紹介',
  'イーストの担当者から',
  'SNS・note',
  'その他',
] as const

export const INQUIRY_SOURCE_DETAIL_MAX = 200

/** 送信された値を検証して、通知メールに載せる文字列にする。想定外の値は「未回答」扱い。 */
export function formatInquirySource(source: unknown, detail: unknown): { source: string; detail: string } {
  const s = typeof source === 'string' ? source.trim() : ''
  const d = typeof detail === 'string' ? detail.trim().slice(0, INQUIRY_SOURCE_DETAIL_MAX) : ''
  return {
    source: (inquirySources as readonly string[]).includes(s) ? s : '未回答',
    detail: d,
  }
}
