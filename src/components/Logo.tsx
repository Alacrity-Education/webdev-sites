import React from 'react'

/** The firm's mark, redrawn from its website: a check in a thin hexagon. The name beside it is text. */
export const Logo: React.FC<{ name: string }> = ({ name }) => {
  const [, main, suffix] = name.match(/^(.*) (\S+)$/)!
  return (
    <>
      <svg aria-hidden="true" className="logo-mark" viewBox="0 0 66 58">
        <path d="M1.500 29 17.200 2h31.600l15.700 27-15.700 27H17.200z" fill="none" stroke="#a3944f" strokeWidth="2" />
        <path d="M13.500 31.500c2.500-1.200 4.500-1 5.500.8l4.500 8C28 26 36 15 45 11.500c2.300-.8 4.500-.9 7-.2C40 17 31.500 28 27.500 46.500c-.8 2.500-3 2.500-4.300.8z" fill="#837229" />
      </svg>
      <b>
        {main} <i>{suffix}</i>
      </b>
    </>
  )
}
