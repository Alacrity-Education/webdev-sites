import React from 'react'

/** The company's sign, redrawn from the photo of its building; `light` for the navy footer. */
export const Logo: React.FC<{ alt?: string; light?: boolean }> = ({ alt = '', light }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={574} src={light ? '/vasistas-alb.svg' : '/vasistas.svg'} width={1516} />
)
