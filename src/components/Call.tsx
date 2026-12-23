import React from 'react'
import { getFirm } from '@/data/site'
import { tel } from '@/utilities/phone'

export const PhoneIcon = () => (
  <svg aria-hidden="true" height="20" viewBox="0 0 24 24" width="20">
    <path
      d="M6.600 10.800a15 15 0 0 0 6.600 6.600l2.200-2.200a1 1 0 0 1 1-.250 11.400 11.400 0 0 0 3.600.570 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.500a1 1 0 0 1 1 1c0 1.250.200 2.450.570 3.570a1 1 0 0 1-.250 1.020z"
      fill="currentColor"
    />
  </svg>
)

/** Phones only: the dispatch number stays at the bottom of the screen on every page. */
export const CallBar = async () => {
  const { contact } = await getFirm()
  return (
    <a className="call-bar" href={tel(contact.dispatch)}>
      <PhoneIcon /> Sunați {contact.dispatch}
    </a>
  )
}

/** The two published numbers, the hours given for calls, and the 112 line written on the company's own ambulance. */
export const CallPanel = async () => {
  const { contact, hours } = await getFirm()
  return (
    <div className="call">
      <p className="call-label">Telefon dispecerat</p>
      <a className="call-number" href={tel(contact.dispatch)}>
        {contact.dispatch}
      </a>
      <p className="call-more">
        Telefon: <a href={tel(contact.phone)}>{contact.phone}</a>
        <br />
        La telefon: <span className="line-sm">{hours}</span> <span className="line-sm">(program publicat în 2022)</span>
      </p>
      <p className="call-112">
        Pentru asistență publică de urgență, sunați <a href="tel:112">112</a>.
      </p>
    </div>
  )
}
