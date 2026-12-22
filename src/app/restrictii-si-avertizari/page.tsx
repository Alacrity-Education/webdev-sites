import { Pagina, Nota, Tel, meta } from '@/site/ui'

export const metadata = meta('Restricții și avertizări', 'Regimul de frontieră, vipera cu corn, animale sălbatice și ce faceți în caz de mușcătură.')

export default function Page() {
  return (
    <Pagina cale="/restrictii-si-avertizari" titlu="Restricții și avertizări" sursa={[['Restricții și avertizări', 'avertizari.html'], ['Anunț pentru turiști (PDF)', 'Anunt_turisti.pdf'], ['Trasee turistice', 'trasee.html']]}>
      <h2 id="frontiera">Regim de frontieră</h2>
      <p>Limita de sud a parcului este granița cu Serbia. În tot parcul este instituit regimul de frontieră, iar toți cei care trec prin zonă trebuie să aibă asupra lor actul de identitate.</p>
      <h2 id="vipera">Vipera cu corn</h2>
      <p>Este un șarpe veninos, prezent în tot parcul. Nu atacă omul: mușcă doar când este agresată sau călcată din greșeală.</p>
      <h3>Cum evitați mușcătura</h3>
      <ul>
        <li>Priviți locul unde puneți piciorul sau mâna, mai ales pe stâncăriile însorite.</li>
        <li>Mergeți în grup de cel puțin două persoane, cu bocanci sau încălțăminte înaltă.</li>
        <li>Nu vă așezați lângă bolovani, grohotișuri sau pereți stâncoși fără să cercetați locul.</li>
        <li>Nu mergeți desculți lângă ape cu vegetație abundentă.</li>
      </ul>
      <Nota titlu="Urgențe: 112">
        <p>În caz de mușcătură de viperă, accident sau persoană rătăcită, sunați la numărul unic 112. Administrația parcului, în timpul programului: <Tel />.</p>
      </Nota>
      <h3>Dacă v-⁠a mușcat o viperă</h3>
      <p>Recomandările publicate de administrația parcului:</p>
      <ol>
        <li>Păstrați-⁠vă calmul. Panica poate înrăutăți simptomele.</li>
        <li>Rețineți cum arăta șarpele: lungime, grosime, forma capului și a cozii, desenul de pe spate.</li>
        <li>Examinați locul: vipera lasă urma unuia sau a ambilor colți.</li>
        <li>Dezinfectați rana cu o substanță fără alcool (apă oxigenată).</li>
        <li>Scoateți inelele, brățările, ciorapii și încălțămintea din zona mușcăturii.</li>
        <li>Aplicați un bandaj compresiv de la locul mușcăturii până la rădăcina membrului, dar care să permită circulația sângelui. Imobilizați apoi membrul, ca la o fractură.</li>
        <li>Mergeți la cel mai apropiat spital, dacă se poate cu un mijloc de transport. Dacă nu, mergeți încet; nu fugiți.</li>
      </ol>
      <h2 id="animale">Urși și lupi</h2>
      <p>Pe trasee pot apărea animale sălbatice, între care ursul și lupul. Nu mergeți noaptea, nu înnoptați pe traseu și nu lăsați resturi de mâncare.</p>
      <h2 id="margini">Margini abrupte</h2>
      <p>Pe vârfuri și lângă pereții stâncoși, nu vă apropiați la mai puțin de 5 m de margine.</p>
    </Pagina>
  )
}
