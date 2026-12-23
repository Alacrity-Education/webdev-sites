import React from 'react'

/** Opens an e-mail with the details a quotation needs; `machine` fills in the subject. */
export const Offer: React.FC<{ email: string; machine?: string; className?: string; children: React.ReactNode }> = ({ email, machine, className, children }) => {
  const subject = machine ? `Cerere de ofertă: ${machine}` : 'Cerere de ofertă'
  const body = [`Tip echipament: ${machine ?? ''}`, 'Detalii despre lucrare: ', '', 'Persoană de contact: ', 'Firma: ', 'Telefon: '].join('\r\n')
  return (
    <a className={className} href={`mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`}>
      {children}
    </a>
  )
}
