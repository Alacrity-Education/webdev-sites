import React from 'react'
import { getFirm } from '@/data/site'
import { tel } from '@/utilities/phone'
import { Missing } from './Missing'

export const Phones: React.FC = async () => {
  const { phones, missing } = await getFirm()
  if (!phones.length) return <Missing>{missing.phone}</Missing>
  return (
    <ul className="phones">
      {phones.map((p) => (
        <li key={p.number}>
          <a href={tel(p.number)}>{p.number}</a> <span>{p.what}</span>
        </li>
      ))}
    </ul>
  )
}

export const Email: React.FC = async () => {
  const { email, missing } = await getFirm()
  return email ? <a href={`mailto:${email}`}>{email}</a> : <Missing>{missing.email}</Missing>
}
