// Mock dataset for the PawMatch prototype
const ANIMALS_DATA = [
  {
    id: 'burek',
    name: 'Burek',
    species: 'Pies',
    age: '3 lata',
    ageGroup: 'Dorosły',
    gender: 'samiec',
    size: 'Średni',
    activity: 'Energiczny',
    shortMeta: 'Pies, 3 lata, energiczny',
    fullMeta: '3 lata, samiec, średni',
    description: 'Uwielbia długie spacery i zabawę piłką.',
    theme: 'yellow', // 'yellow' | 'peach' | 'mint'
    featured: true
  },
  {
    id: 'mruczka',
    name: 'Mruczka',
    species: 'Kot',
    age: '2 lata',
    ageGroup: 'Dorosły',
    gender: 'samica',
    size: 'Mały',
    activity: 'Spokojny',
    shortMeta: 'Kot, 2 lata, łagodna',
    fullMeta: '2 lata, samica, mała',
    description: 'Łagodna, lubi spać na kolanach.',
    theme: 'peach',
    featured: true
  },
  {
    id: 'fafik',
    name: 'Fafik',
    species: 'Pies',
    age: '8 lat',
    ageGroup: 'Senior',
    gender: 'samiec',
    size: 'Duży',
    activity: 'Spokojny',
    shortMeta: 'Pies, 8 lat, spokojny',
    fullMeta: '8 lat, samiec, duży',
    description: 'Spokojny senior, idealny do domu z ogrodem.',
    theme: 'mint',
    featured: true
  },
  {
    id: 'luna',
    name: 'Luna',
    species: 'Pies',
    age: '1 rok',
    ageGroup: 'Dorosły',
    gender: 'samica',
    size: 'Średni',
    activity: 'Energiczny',
    shortMeta: 'Pies, 1 rok, ciekawska',
    fullMeta: '1 rok, samica, średnia',
    description: 'Ciekawska i szybko się uczy komend.',
    theme: 'yellow',
    featured: false
  },
  {
    id: 'tygrys',
    name: 'Tygrys',
    species: 'Kot',
    age: '4 lata',
    ageGroup: 'Dorosły',
    gender: 'samiec',
    size: 'Średni',
    activity: 'Umiarkowany',
    shortMeta: 'Kot, 4 lata, niezależny',
    fullMeta: '4 lata, samiec, średni',
    description: 'Niezależny łowca, dogaduje się z dziećmi.',
    theme: 'peach',
    featured: false
  },
  {
    id: 'kropka',
    name: 'Kropka',
    species: 'Pies',
    age: '5 lat',
    ageGroup: 'Dorosły',
    gender: 'samica',
    size: 'Mały',
    activity: 'Spokojny',
    shortMeta: 'Pies, 5 lat, przytulaśna',
    fullMeta: '5 lat, samica, mała',
    description: 'Przytulaśna, dobra dla mieszkania w bloku.',
    theme: 'mint',
    featured: false
  },
  {
    id: 'puszek',
    name: 'Puszek',
    species: 'Kot',
    age: '6 mies.',
    ageGroup: 'Szczenię / kocię',
    gender: 'samiec',
    size: 'Mały',
    activity: 'Energiczny',
    shortMeta: 'Kot, 6 mies., pełen energii',
    fullMeta: '6 mies., samiec, mały',
    description: 'Kocię pełne energii, szuka towarzysza.',
    theme: 'yellow',
    featured: false
  },
  {
    id: 'reksio',
    name: 'Reksio',
    species: 'Pies',
    age: '2 lata',
    ageGroup: 'Dorosły',
    gender: 'samiec',
    size: 'Duży',
    activity: 'Energiczny',
    shortMeta: 'Pies, 2 lata, aktywny',
    fullMeta: '2 lata, samiec, duży',
    description: 'Aktywny, świetny kompan do biegania.',
    theme: 'peach',
    featured: false
  }
];

// Page routes configuration
const ROUTES = {
  home: 'index.html',
  adopt: 'adopt.html'
};