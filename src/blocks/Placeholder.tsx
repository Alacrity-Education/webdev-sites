import React from 'react'
import { Md } from '@/components/Md'
import { t } from '@/i18n/lang'

/** Something the company still has to supply. Marked so nobody takes it for content. */
export const Placeholder: React.FC<{ title: string; text: string }> = ({ title, text }) => (
  <div className="wrap placeholder-wrap">
    <aside className="placeholder">
      <strong>{t().missing}: {title}</strong>
      <p>
        <Md>{text}</Md>
      </p>
    </aside>
  </div>
)
