import React from 'react'

/** The two trades in one drawing: a bridge crane carrying registers and printed forms.
 *  The girder spans the whole screen; the hoist and its load keep their size. */
export const Crane: React.FC = () => (
  <div aria-hidden="true" className="crane">
    <div className="girder" />
    <div className="hoist">
      <svg className="trolley" viewBox="0 0 320 92">
        <path d="M70 0h180v62q0 8-8 8H78q-8 0-8-8z" fill="#17133f" />
        <path d="M70 14h180v7H70z" fill="#f8c22b" />
        <circle cx="104" cy="45" fill="#fff" r="13" />
        <circle cx="216" cy="45" fill="#fff" r="13" />
        <circle cx="104" cy="45" fill="#332c7c" r="5" />
        <circle cx="216" cy="45" fill="#332c7c" r="5" />
        <path d="M136 70h48v22h-48z" fill="#17133f" />
      </svg>
      <div className="cable" />
      <svg className="load" viewBox="0 0 320 318">
        <path d="M132 0h56v34q0 10-10 10h-36q-10 0-10-10z" fill="#17133f" />
        <path d="M132 12h56v7h-56z" fill="#f8c22b" />
        <path d="M160 44v18c0 6 15 9 15 23a15 15 0 0 1-30 0" fill="none" stroke="#17133f" strokeLinecap="round" strokeWidth="9" />
        <path d="M160 96 62 158M160 96l98 62" fill="none" stroke="#17133f" strokeWidth="5" />
        {/* A pad of forms in three copies */}
        <path d="M52 178h222v7H52z" fill="#fff" />
        <path d="M46 170h222v8H46z" fill="#c9c4ec" />
        <path d="M50 162h222v8H50z" fill="#fff" />
        <path d="M50 158h34v27H50z" fill="#17133f" />
        {/* Bound registers, spines to the front */}
        <path d="M34 185h252v42H34z" fill="#332c7c" />
        <path d="M58 185h8v42h-8zM254 185h8v42h-8z" fill="#f8c22b" />
        <path d="M22 227h270v34H22z" fill="#fff" />
        <path d="M46 227h8v34h-8zM260 227h8v34h-8z" fill="#332c7c" />
        <path d="M30 261h260v45H30z" fill="#17133f" />
        <path d="M54 261h8v45h-8zM258 261h8v45h-8z" fill="#fff" />
        <g fontFamily="var(--f-title), Arial Narrow, sans-serif" fontSize="25" fontWeight="800" letterSpacing="3" textAnchor="middle">
          <text fill="#fff" x="160" y="215">REGISTRU</text>
          <text fill="#332c7c" x="157" y="253">FACTURI</text>
          <text fill="#fff" x="160" y="292">AVIZE</text>
        </g>
        <path d="M12 306h296v12H12z" fill="#17133f" />
        <path d="M62 156v152M258 156v152" fill="none" stroke="#17133f" strokeWidth="5" />
      </svg>
    </div>
  </div>
)
