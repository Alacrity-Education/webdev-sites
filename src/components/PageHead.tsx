import React from 'react'
import { pathOf } from '@/data/site'
import type { Lang, PageDoc } from '@/types'
import { Strata } from './Strata'

export const PageHead: React.FC<{ page: PageDoc; lang: Lang }> = ({ page, lang }) => (
  <div className="page-head">
    {page.strata && <Strata colours={page.strata} id="head" wide />}
    <div className="wrap">
      <nav aria-label={lang === 'ro' ? 'Unde vă aflați' : 'You are here'} className="crumbs">
        <a href={lang === 'ro' ? '/' : '/en'}>{lang === 'ro' ? 'Acasă' : 'Home'}</a>
        {page.parent && <a href={pathOf(page.parent, lang)}>{page.parent.title[lang]}</a>}
      </nav>
      <h1>{page.title[lang]}</h1>
      {page.lead && <p className="lead">{page.lead[lang]}</p>}
    </div>
  </div>
)
