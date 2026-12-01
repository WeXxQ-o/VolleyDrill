export const DRILL_CATEGORIES = [
  { value: 'rozcvicka', label: 'Rozcvička' },
  { value: 'prihravka', label: 'Prihrávka a príjem' },
  { value: 'podanie', label: 'Podanie' },
  { value: 'utok', label: 'Útok a smeč' },
  { value: 'blok', label: 'Blok a obrana' },
  { value: 'hra', label: 'Herné cvičenie' },
]

export const DRILL_LEVELS = [
  { value: 'zaciatocnik', label: 'Začiatočník' },
  { value: 'pokrocily', label: 'Pokročilý' },
  { value: 'sutazny', label: 'Súťažný' },
]

export const DRILL_INTENSITIES = [
  { value: 'nizka', label: 'Nízka', weight: 1 },
  { value: 'stredna', label: 'Stredná', weight: 2 },
  { value: 'vysoka', label: 'Vysoká', weight: 3 },
]

export const TRAINING_PHASES = [
  { value: 'rozcvicka', label: 'Rozcvička' },
  { value: 'hlavna', label: 'Hlavná časť' },
  { value: 'zaver', label: 'Záver a hra' },
]

export const INITIAL_DRILLS = [
  {
    id: 'drill-1',
    title: 'Dynamická rozcvička s loptou',
    category: 'rozcvicka',
    level: 'zaciatocnik',
    duration: 10,
    minPlayers: 2,
    intensity: 'nizka',
    equipment: ['lopta'],
    description:
      'Rozklusanie, mobilita ramien a odbíjanie vo dvojiciach na krátku vzdialenosť s postupným zrýchľovaním tempa.',
    isCustom: false,
  },
  {
    id: 'drill-2',
    title: 'Odbitie prstami v pohybe',
    category: 'prihravka',
    level: 'zaciatocnik',
    duration: 12,
    minPlayers: 2,
    intensity: 'nizka',
    equipment: ['lopta'],
    description:
      'Hráči si prihrávajú prstami a po každom odbití sa presúvajú bočným krokom ku kužeľu a späť. Dôraz na postavenie pod loptou.',
    isCustom: false,
  },
  {
    id: 'drill-3',
    title: 'Príjem podania do zóny nahrávača',
    category: 'prihravka',
    level: 'pokrocily',
    duration: 15,
    minPlayers: 6,
    intensity: 'stredna',
    equipment: ['lopty', 'sieť', 'terč'],
    description:
      'Trojica na príjme prijíma cielené plachtiace podanie z opačnej strany siete s cieľom doručiť presnú loptu do zóny 2/3.',
    isCustom: false,
  },
  {
    id: 'drill-4',
    title: 'Presnosť plachtiaceho podania do zón',
    category: 'podanie',
    level: 'pokrocily',
    duration: 12,
    minPlayers: 4,
    intensity: 'stredna',
    equipment: ['lopty', 'sieť', 'kužele'],
    description:
      'Podávajúci striedavo mieri do vyznačených zón 1, 5 a 6. Po každom úspešnom zásahu si hráči zapisujú bod.',
    isCustom: false,
  },
  {
    id: 'drill-5',
    title: 'Skákané podanie pod tlakom',
    category: 'podanie',
    level: 'sutazny',
    duration: 15,
    minPlayers: 4,
    intensity: 'vysoka',
    equipment: ['lopty', 'sieť'],
    description:
      'Séria 10 skákaných podaní s cieľom splniť limit minimálne 8 úspešných pokusov pri plnej rýchlosti rozbehu.',
    isCustom: false,
  },
  {
    id: 'drill-6',
    title: 'Útočný rozbeh a smeč z hlavného kôlu',
    category: 'utok',
    level: 'pokrocily',
    duration: 18,
    minPlayers: 6,
    intensity: 'vysoka',
    equipment: ['lopty', 'sieť'],
    description:
      'Nahrávač distribuuje vysokú loptu do zóny 4, smečiari striedajú úder po čiare a do diagonály s kontrolou doskoku.',
    isCustom: false,
  },
  {
    id: 'drill-7',
    title: 'Rýchly útok stredom (kombinácia)',
    category: 'utok',
    level: 'sutazny',
    duration: 15,
    minPlayers: 5,
    intensity: 'vysoka',
    equipment: ['lopty', 'sieť'],
    description:
      'Stredový blokár nacvičuje načasovanie výskoku na nízku nahrávku po presnej prihrávke z poľa.',
    isCustom: false,
  },
  {
    id: 'drill-8',
    title: 'Presun na dvojblok a vykrytie',
    category: 'blok',
    level: 'pokrocily',
    duration: 15,
    minPlayers: 6,
    intensity: 'vysoka',
    equipment: ['lopty', 'sieť'],
    description:
      'Stredový blokár reaguje na smer nahrávky, uzatvára dvojblok na okraji siete a zadná línia zaujíma obranné postavenie.',
    isCustom: false,
  },
  {
    id: 'drill-9',
    title: 'Obrana v poli po tvrdom údere',
    category: 'blok',
    level: 'zaciatocnik',
    duration: 12,
    minPlayers: 4,
    intensity: 'stredna',
    equipment: ['lopty'],
    description:
      'Tréner alebo spoluhráč odbíja kontrolované smeče do brániacej dvojice. Cieľom je nízky postoj a udržanie lopty v hre.',
    isCustom: false,
  },
  {
    id: 'drill-10',
    title: 'Riadená hra 6 na 6 s bonusom za prihrávku',
    category: 'hra',
    level: 'sutazny',
    duration: 20,
    minPlayers: 12,
    intensity: 'vysoka',
    equipment: ['lopta', 'sieť'],
    description:
      'Herný set do 15 bodov, v ktorom úspešný útok po perfektnej prihrávke prináša tímu 2 body.',
    isCustom: false,
  },
]
