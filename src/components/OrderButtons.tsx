import React from 'react'
import { Buttons } from './Md'

export const orderMail = (subject: string) => `mailto:office@coffee-expert.ro?subject=${encodeURIComponent(subject)}`

/** Orders go by phone or e-mail; the message already names the product. */
export const OrderButtons: React.FC<{ subject: string }> = ({ subject }) => (
  <Buttons
    actions={[
      { label: 'Sunați: 0756 566 656', href: 'tel:+40756566656' },
      { label: 'Comandați prin e-mail', href: orderMail(subject) },
    ]}
  />
)
