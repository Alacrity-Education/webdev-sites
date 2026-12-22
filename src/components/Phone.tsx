import React from 'react'
import { tel } from '@/utilities/phone'

export const PhoneIcon = () => (
  <svg aria-hidden="true" height="20" viewBox="0 0 24 24" width="20">
    <path
      d="M6.600 10.800a15 15 0 0 0 6.600 6.600l2.200-2.200a1 1 0 0 1 1-.250 11.400 11.400 0 0 0 3.600.570 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.500a1 1 0 0 1 1 1c0 1.250.200 2.450.570 3.570a1 1 0 0 1-.250 1.020z"
      fill="currentColor"
    />
  </svg>
)

/** Both numbers of the company, in its own order. */
export const Phones: React.FC<{ contact: { phone: string; phone2: string } }> = ({ contact }) => (
  <>
    {[contact.phone, contact.phone2].map((p) => (
      <a className="line" href={tel(p)} key={p}>
        {p}
      </a>
    ))}
  </>
)
