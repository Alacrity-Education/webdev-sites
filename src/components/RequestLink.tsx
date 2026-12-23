'use client'
import Link from 'next/link'
import React from 'react'
import { useRequest } from './request'

/** The highlighted button in the header, with the number of models chosen so far. */
export const RequestLink: React.FC = () => {
  const n = useRequest().length
  return (
    <Link className="request-link" href="/contact#cerere">
      <span className="wide-only">Cererea mea</span>
      <span className="small-only">Cerere</span>
      {n > 0 && <span className="count"> {n}<span className="sr">{n === 1 ? ' model' : ' modele'}</span></span>}
    </Link>
  )
}
