'use client'
import React from 'react'
import { useNow } from '@/utilities/useNow'

/** The holiday closure, on every page until its last day. */
export const Notice: React.FC<{ from: string; to: string; text: string }> = ({ from, to, text }) => {
  const now = useNow()
  if (now && (now.ymd < from || now.ymd > to)) return null
  return (
    <div className="notice" role="note">
      <p className="wrap">{text}</p>
    </div>
  )
}
