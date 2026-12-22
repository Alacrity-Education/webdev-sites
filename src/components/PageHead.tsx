import type { Lang } from '@/lib/i18n'
import { Inline, joined } from './Text'

/** Title of an inner page. */
export const PageHead = ({ title, lead, lang }: { title: string; lead?: string; lang: Lang }) => (
  <header className="page-head">
    <div className="wrap">
      <h1>{joined(title)}</h1>
      {lead && <p className="lead"><Inline lang={lang} text={lead} /></p>}
    </div>
  </header>
)
