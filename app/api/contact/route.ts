import { NextResponse } from 'next/server'
import { sendContactMail, inquiryConfirmation } from '@/lib/contactMail'
import { siteUrl } from '@/lib/site'
import { formatInquirySource } from '@/lib/inquirySource'
import { formatGovernanceFields } from '@/lib/governanceInquiry'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(req: Request) {
  const body = await req.json().catch(() => null)

  const name = typeof body?.name === 'string' ? body.name.trim() : ''
  const email = typeof body?.email === 'string' ? body.email.trim() : ''
  const topic = typeof body?.topic === 'string' ? body.topic.trim() : ''
  const message = typeof body?.message === 'string' ? body.message.trim() : ''
  const source = formatInquirySource(body?.source, body?.sourceDetail)

  if (!name || !email || !message || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: '入力内容をご確認ください。' }, { status: 400 })
  }

  try {
    await sendContactMail({
      subject: `【お問い合わせ】${name}様より`,
      fields: {
        'お名前': name,
        'メールアドレス': email,
        'お問い合わせ種別': topic,
        ...formatGovernanceFields(topic, body),
        'お問い合わせ内容': message,
        '何でお知りになったか': source.source,
        '何でお知りになったか（詳細）': source.detail,
      },
      ...inquiryConfirmation(email, name, siteUrl),
    })
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: '送信に失敗しました。時間をおいて再度お試しください。' }, { status: 500 })
  }
}
