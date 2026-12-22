import { T, type Lang } from '@/lib/i18n'

/** Label of a link that leaves this site: an arrow for the eye, words for a screen reader. */
export const External = ({ children, lang }: { children: React.ReactNode; lang: Lang }) => {
  const icon = (
    <>
      <svg className="ext" viewBox="0 0 12 12" width="11" height="11" aria-hidden="true">
        <path d="M2.500 1.500h8v8M10.500 1.500l-9 9" fill="none" stroke="currentColor" strokeWidth="1.800" />
      </svg>
      <span className="sr"> ({T[lang].external})</span>
    </>
  )
  if (typeof children !== 'string') return <>{children}{icon}</>
  // The arrow stays on the line of the last word when the label wraps.
  const cut = children.lastIndexOf(' ') + 1
  return <>{children.slice(0, cut)}<span className="nowrap">{children.slice(cut)}{icon}</span></>
}
