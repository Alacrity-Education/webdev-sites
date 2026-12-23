import type { Both, PageKey } from '@/lib/i18n'

export const META: Record<PageKey, Both<{ title: string; description: string }>> = {
  home: {
    hu: { title: 'Autóbuszbérlés Gyergyószentmiklóson', description: 'Bel- és külföldi személyszállítás 16–50 férőhelyes járművekkel iskoláknak, cégeknek, egyesületeknek, esküvőkre és kirándulásokra.' },
    ro: { title: 'Închirieri de autobuze în Gheorgheni', description: 'Transport național și internațional de persoane cu vehicule de la 16 la 50 de locuri, pentru școli, firme, asociații, nunți și excursii.' },
  },
  fleet: {
    hu: { title: 'Járműpark', description: 'Mercedes Tourismo, MAN, BMC ProBus és Iveco járművek fényképekkel és a férőhelyek számával.' },
    ro: { title: 'Parc auto', description: 'Autobuze și microbuze Mercedes Tourismo, MAN, BMC ProBus și Iveco, cu fotografii și numărul de locuri.' },
  },
  services: {
    hu: { title: 'Szolgáltatások', description: 'Személyszállítás magánszemélyeknek, iskoláknak, egyesületeknek és cégeknek, esküvők, transzferek, kirándulások, csoportszervezés.' },
    ro: { title: 'Servicii', description: 'Transport pentru persoane particulare, școli, asociații și firme, nunți, transferuri, excursii și organizare de grupuri.' },
  },
  timetables: {
    hu: { title: 'Menetrendek', description: 'Gyergyószentmiklós – Ártánd – Budapest és Remete – Gyergyószentmiklós – Csíkszereda autóbuszjáratok indulásai.' },
    ro: { title: 'Curse regulate', description: 'Plecările curselor Gheorgheni – Borș – Budapesta și Remetea – Gheorgheni – Miercurea Ciuc.' },
  },
  contact: {
    hu: { title: 'Elérhetőség', description: 'Autóbuszbérlés, jegy- és bérletvásárlás: Nicolae Bălcescu utca 11. szám, Gyergyószentmiklós, a Maros Szálloda mellett.' },
    ro: { title: 'Contact', description: 'Închiriere autobuze, bilete și abonamente: Str. Nicolae Bălcescu nr. 11, Gheorgheni, lângă Hotelul Mureș.' },
  },
}
