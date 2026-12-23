import React from 'react'
import type { Office } from '@/types'

export const Phone: React.FC<{ office: Office }> = ({ office }) => (
  <a className="nowrap" href={`tel:${office.phoneHref}`}>
    {office.phone}
  </a>
)
