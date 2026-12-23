import type { Lang } from '@/types'
import { T } from '@/utilities/labels'

/** An e-mail address link with the subject and the questions already written. */
export const mailTo = (lang: Lang, to: string, subject: string, fields: string[], what = '') => {
  const t = T[lang]
  const body = [t.hello, '', `${t.want}${what ? ` ${what}` : ''}`, '', ...fields.map((f) => `${f}: `)].join('\r\n')
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
