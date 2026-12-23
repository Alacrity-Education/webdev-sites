import React from 'react'
import { tel } from '@/utilities/phone'

export const PhoneIcon = () => (
  <svg aria-hidden="true" height="20" viewBox="0 0 24 24" width="20">
    <path
      d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.600.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.500a1 1 0 0 1 1 1c0 1.250.2 2.450.570 3.570a1 1 0 0 1-.25 1.020z"
      fill="currentColor"
    />
  </svg>
)

export const Phone: React.FC<{ number: string; className?: string; icon?: boolean; verb?: 'shown' | 'hidden' }> = ({ number, className, icon, verb }) => (
  <a className={className} href={tel(number)}>
    {icon && <PhoneIcon />}
    <span>
      {verb && <span className={verb === 'hidden' ? 'sr' : undefined}>Sunați </span>}
      {number}
    </span>
  </a>
)
