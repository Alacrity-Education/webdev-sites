import { T, type Lang } from '@/lib/i18n'

/** Searches the real catalogue: a plain GET form that opens the results on the official website. */
const ACTION = {
  ro: 'https://biblioteca.judetulharghita.ro/ro/h/129/catalog-online',
  hu: 'https://konyvtar.hargitamegye.ro/hu/h/129/online-katalogus',
}

export const Catalog = ({ lang, id }: { lang: Lang; id: string }) => {
  const t = T[lang].catalog
  return (
    <form className="catalog" action={ACTION[lang]} method="get" role="search" aria-label={t.name}>
      <input type="hidden" name="lang" value={lang} />
      <input type="hidden" name="nyit" value="129" />
      <label htmlFor={`${id}-q`}>{t.label}</label>
      <div className="catalog-row">
        <input id={`${id}-q`} type="search" name="ker" required placeholder={t.hint} autoComplete="off" />
        <button type="submit" className="button">{t.button}</button>
      </div>
      <div className="catalog-more">
        <label htmlFor={`${id}-k`}>{t.where}</label>
        <select id={`${id}-k`} name="kid" defaultValue="001">
          <option value="001">{t.here}</option>
          <option value="">{t.all}</option>
        </select>
        <span>{t.note}</span>
      </div>
    </form>
  )
}
