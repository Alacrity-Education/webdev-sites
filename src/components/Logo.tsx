import React from 'react'

/** The anchor from the middle of the workshop's logo, with the name beside it: the full logo is unreadable at this size. */
export const Mark: React.FC = () => (
  <>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img alt="" className="logo" height={52} src="/ancora.svg" width={52} />
    <span>Galeria Ancora</span>
  </>
)

/** The whole logo, traced from the one on the workshop's website, for dark areas. */
export const FullLogo: React.FC = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt="Sigla Galeria Ancora: o ancoră cu un delfin încolăcit" className="logo" height={2210} loading="lazy" src="/sigla-alb.svg" width={2240} />
)
