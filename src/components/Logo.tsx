import React from 'react'

const S = 'M197 90C187 68 134 67 134 98c0 33 60 25 60 57 0 31-53 31-67 7'

/** The firm's mark, redrawn from its website: a U crossed by an S with a bar, in light blue over a navy shadow. */
export const Mark: React.FC = () => (
  <svg aria-hidden="true" className="logo-mark" viewBox="52 8 236 286">
    <g fill="none" stroke="#193251">
      <path d="M78 58v98a86 82 0 0 0 86 82" strokeWidth="46" />
      <path d="M262 58h-34" strokeWidth="12" />
      <path d="M234 58v107c0 24-10 42-28 52" strokeWidth="13" />
      <path d={S} strokeWidth="24" transform="translate(12 -6)" />
      <path d="M178 12v274" strokeWidth="14" />
    </g>
    <g fill="none" stroke="#7fa8d7">
      <path d="M90 68v89a86 82 0 0 0 172 0V68" strokeWidth="46" />
      <path d={S} strokeWidth="24" />
      <path d="M169 18v274" strokeWidth="17" />
    </g>
  </svg>
)

/** The name is text: the first word bold, the second light, as in the firm's logo. */
export const Logo: React.FC<{ name: string }> = ({ name }) => {
  const [first, ...rest] = name.split(' ')
  return (
    <>
      <Mark />
      <span className="wordmark">
        <b>{first}</b> {rest.join(' ')}
      </span>
    </>
  )
}
