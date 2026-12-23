import React from 'react'

/** The company's logo, traced from its leaflets: the green plate for the header, cream letters with the motto for the footer. */
export const Logo: React.FC<{ footer?: boolean }> = ({ footer }) =>
  footer ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img alt="Naturasan. Calitatea ce creează dependență" className="logo" height={1111} src="/naturasan-crem.svg" width={2833} />
  ) : (
    // eslint-disable-next-line @next/next/no-img-element
    <img alt="Naturasan, prima pagină" className="logo" height={1188} src="/naturasan.svg" width={3074} />
  )
