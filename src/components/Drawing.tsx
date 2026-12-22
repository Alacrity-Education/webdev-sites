import React from 'react'

/** A clipboard with a heartbeat line and a stethoscope, in the colours from lab.json. */
export const Clipboard: React.FC = () => (
  <svg aria-hidden="true" className="drawing" viewBox="0 0 660 560">
    <circle cx="330" cy="290" fill="var(--line)" r="260" />
    <rect fill="var(--brand)" height="410" rx="22" width="310" x="150" y="100" />
    <rect fill="#fff" height="354" rx="8" width="262" x="174" y="132" />
    <path d="M250 84h26a30 30 0 0 1 58 0h26a10 10 0 0 1 10 10v38H240V94a10 10 0 0 1 10-10z" fill="var(--deep)" />
    <path d="M198 220h52l18-34 26 74 22-54 12 14h84" fill="none" stroke="var(--mid)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="9" />
    <path d="M202 306h16v16h-16zM202 354h16v16h-16zM202 402h16v16h-16z" fill="var(--accent)" />
    <path d="M236 314h150M236 362h112M236 410h138" stroke="var(--line)" strokeLinecap="round" strokeWidth="12" />
    <path d="M470 196v74a52 52 0 0 0 104 0v-74M522 322v62c0 74-116 74-116 8" fill="none" stroke="var(--deep)" strokeLinecap="round" strokeWidth="14" />
    <path d="M470 196h18M574 196h-18" stroke="var(--deep)" strokeLinecap="round" strokeWidth="18" />
    <circle cx="406" cy="380" fill="var(--deep)" r="32" />
    <circle cx="406" cy="380" fill="var(--accent)" r="17" />
    <rect fill="var(--deep)" height="20" width="660" x="0" y="540" />
  </svg>
)

const ICONS = {
  tube: 'M17 6h14M20 6v30a6 6 0 0 0 12 0V6M20 24h12M10 42h30',
  stethoscope: 'M12 6H8v12a10 10 0 0 0 20 0V6h-4M18 28v5a9 9 0 0 0 18 0v-6M36 27a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  xray: 'M8 6h32v36H8zM24 12v24M16 17c5-2 11-2 16 0M15 24c6-2 12-2 18 0M16 31c5-2 11-2 16 0',
}

/** Line icons for the three departments. */
export const Icon: React.FC<{ name: keyof typeof ICONS }> = ({ name }) => (
  <svg aria-hidden="true" height="56" viewBox="0 0 48 48" width="56">
    <path d={ICONS[name]} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
  </svg>
)
