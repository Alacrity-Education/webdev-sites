import React from 'react'

/** The company's mark, traced from the banner of its own site, with the name beside it. */
export const Logo: React.FC<{ white?: boolean }> = ({ white }) => (
  <>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img alt="" height={1390} src={`/images/sigla-kodagro${white ? '-alb' : ''}.svg`} width={1190} />
    <span className="wordmark">KODAGRO</span>
  </>
)
