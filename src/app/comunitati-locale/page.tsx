import { Ext, Foto, Lipsa, Pagina, meta, of } from '@/site/ui'

export const metadata = meta('Comunități locale', 'Oamenii din Parcul Natural Porțile de Fier: români, sârbi, cehi, romi, maghiari și germani.')

export default function Page() {
  return (
    <Pagina cale="/comunitati-locale" titlu="Comunități locale" intro="În parc trăiesc români, sârbi, cehi, romi, maghiari și germani. Fiecare comunitate și-⁠a păstrat casele, portul, sărbătorile și meșteșugurile." sursa={[['Comunități locale', 'comunitati.html'], ['Monografia parcului, 2021 (PDF)', 'PNPF_monografie_for_web.pdf']]}>
      <h2>Unde trăiesc</h2>
      <ul>
        <li><strong>Românii</strong> sunt majoritari în cea mai mare parte a parcului.</li>
        <li><strong>Sârbii</strong> trăiesc mai ales în vest, la Moldova Nouă și în comuna Pojejena. La recensământul din 1992 erau peste 80% din locuitori la Măcești, Belobreșca, Radimna, Divici și Svinița.</li>
        <li><strong>Cehii</strong> au venit la începutul secolului al XIX-lea. În 1992 reprezentau peste 90% din locuitori la Bigăr, Eibenthal, Sfânta Elena și Gârnic.</li>
        <li><strong>Romii</strong> sunt mai numeroși la Eșelnița și Liubcova.</li>
        <li><strong>Maghiarii și germanii</strong> trăiau mai ales la Orșova și Moldova Veche.</li>
      </ul>
      <p>Majoritatea locuitorilor sunt ortodocși. Cehii și maghiarii sunt în mare parte romano-catolici.</p>
      <Foto src="manastire_2_mare.jpg" w={800} h={602} alt="Mănăstirea Sf. Ana, deasupra Orșovei" legenda="Mănăstirea Sf. Ana, Orșova" />
      <h2>Câți sunt</h2>
      <p>În 2002, parcul avea 55.321 de locuitori. Populația scade după 1989, prin natalitate redusă și plecări. Oamenii locuiesc mai ales pe malul Dunării, pe terase și la vărsarea afluenților; în Munții Almăjului sunt întinderi mari nelocuite.</p>
      <Lipsa>date de populație mai noi decât cele din 1992–2002.</Lipsa>
      <p><Ext href={of('comunitati.html')}>Statisticile complete, pe pagina oficială</Ext></p>
    </Pagina>
  )
}
