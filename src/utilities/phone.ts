import type { Lang } from '@/i18n'

/** "0723 282 021" as written for readers abroad: "+40 723 282 021". */
export const written = (phone: string, lang: Lang) => (lang === 'en' ? phone.replace(/^0/, '+40 ') : phone)

/**
 * The dial address of a published phone number.
 * "0200 000 000", "40200000000", "+40 (0)200 000 000" and "0040 200 000 000" all give "tel:+40200000000";
 * "0700 000 000 int. 12" gives "tel:+40700000000,12" (a short pause, then the extension).
 * One number in each field: two numbers written together stop the build.
 */
export const tel = (phone: string) => {
  const [main = '', ext = ''] = phone.replace(/^tel:/, '').split(/\s*,?\s*\b(?:int|interior|ext)\b\.?\s*|\s*,\s*/i)
  const digits = main.replace(/\D/g, '')
  const abroad = /^\s*(?:\+(?!\s*40)|00(?!\s*40))/.test(main)
  const national = digits.replace(/^0040|^40(?=\d{9})/, '').replace(/^0/, '')
  if (!digits || (!abroad && national.length > 9)) throw new Error(`content: "${phone}" is not one phone number`)
  // Short numbers (021 9xxx, 112, *1234) exist only inside the country.
  const number = abroad ? `+${digits.replace(/^00/, '')}` : national.length === 9 ? `+40${national}` : main.replace(/[^\d*]/g, '')
  return `tel:${number}${ext && `,${ext.replace(/\D/g, '')}`}`
}
