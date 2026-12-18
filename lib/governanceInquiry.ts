// お問い合わせフォームで種別「AI・データガバナンスについて」を選んだときだけ出す任意項目。
//
// 【入れた理由】2026-12
// AI・データガバナンス設計支援（/ai-governance）は、できることがMicrosoft 365のライセンス構成で
// 大きく変わる。最初のヒアリングの前に前提が分かっていると、提案の質と速さが上がるため。
// 必須にすると問い合わせが減るので、すべて任意（「わからない」も選べる）。

export const GOVERNANCE_TOPIC = 'AI・データガバナンスについて'

export const governanceLicenses = [
  'Microsoft 365 E5（またはMicrosoft Purview スイート）',
  'Microsoft 365 E3',
  'Microsoft 365 Business Premium',
  'その他・わからない',
] as const

export const governanceUserCounts = ['〜100名', '101〜500名', '501〜1,000名', '1,001名以上'] as const

export const governanceCopilotStatus = ['導入済み', '試験導入中', '導入を検討中', '予定なし・未定'] as const

function pick(list: readonly string[], v: unknown): string {
  const s = typeof v === 'string' ? v.trim() : ''
  return list.includes(s) ? s : '未回答'
}

/** 送信された値を検証して、通知メールに載せる項目にする。種別がガバナンス以外なら何も返さない。 */
export function formatGovernanceFields(topic: string, body: any): Record<string, string> {
  if (topic !== GOVERNANCE_TOPIC) return {}
  return {
    'ご利用中のライセンス': pick(governanceLicenses, body?.govLicense),
    'ユーザー数': pick(governanceUserCounts, body?.govUsers),
    'Copilotの導入状況': pick(governanceCopilotStatus, body?.govCopilot),
  }
}
