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
    ageGroup: 'Młody',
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
// Additional mock attributes used by catalog filters and Match scoring.
const ANIMAL_DETAILS = [
  ['Mieszaniec', 1, 2, 2, 1, 1], ['Europejski', 0, 0, 0, 0, 0],
  ['Mieszaniec', 2, 1, 0, 1, 2], ['Border collie', 1, 2, 2, 2, 2],
  ['Europejski', 0, 1, 1, 0, 0], ['Jamnik', 0, 1, 0, 0, 1],
  ['Europejski', 0, 2, 2, 1, 1], ['Labrador', 1, 2, 2, 1, 2]
];
ANIMALS_DATA.forEach((animal, index) => {
  const [breed, housing, time, energy, experience, budget] = ANIMAL_DETAILS[index];
  Object.assign(animal, { breed, housing, time, energy, experience, budget });
});
ANIMALS_DATA.push(
  { id: 'tofik', name: 'Tofik', species: 'Inne', breed: 'Królik miniaturowy', age: '2 lata', ageGroup: 'Dorosły', gender: 'samiec', size: 'Mały', activity: 'Umiarkowany', shortMeta: 'Królik, 2 lata', fullMeta: '2 lata, samiec, mały', description: 'Potrzebuje przestrzeni do ruchu i codziennej opieki.', theme: 'mint', housing: 0, time: 1, energy: 1, experience: 1, budget: 1 },
  { id: 'mila', name: 'Mila', species: 'Kot', breed: 'Brytyjski', age: '7 lat', ageGroup: 'Senior', gender: 'samica', size: 'Mały', activity: 'Spokojny', shortMeta: 'Kot, 7 lat', fullMeta: '7 lat, samica, mała', description: 'Lubi ciszę i spokojne towarzystwo.', theme: 'peach', housing: 0, time: 1, energy: 0, experience: 0, budget: 1 }
);
Object.assign(ROUTES, { animal: 'animal.html', application: 'application.html', match: 'match.html', behavior: 'behavior.html' });

// Shared question definitions keep Match and adoption answers compatible.
const MATCH_QUESTIONS = [
  { key: 'housing', label: 'Jakie masz warunki mieszkaniowe?', options: ['Mieszkanie', 'Dom bez ogrodu', 'Dom z ogrodem'] },
  { key: 'time', label: 'Ile czasu dziennie możesz poświęcić na opiekę?', options: ['Do 1 godziny', '1–3 godziny', 'Ponad 3 godziny'] },
  { key: 'energy', label: 'Jaki jest Twój poziom aktywności?', options: ['Niski', 'Umiarkowany', 'Wysoki'] },
  { key: 'experience', label: 'Jakie masz doświadczenie ze zwierzętami?', options: ['Brak', 'Podstawowe', 'Duże'] },
  { key: 'budget', label: 'Jaki masz miesięczny budżet na opiekę?', options: ['Do 200 zł', '200–500 zł', 'Ponad 500 zł'] }
];

// Deliberately incomplete mock profile to demonstrate uncertain matching.
ANIMALS_DATA.find(animal => animal.id === 'fafik').experience = null;

// Fictional profile details for the visual characteristics panel.
const PROFILE_DETAILS = {
  burek: ['4 miesięcy', 'Burek to radosny mieszaniec, który kocha spacery i zabawę piłką. Szybko się uczy i szuka aktywnego domu.', [[85,'Wysoka'],[75,'Przyjazny'],[50,'Z psami'],[95,'Bardzo dobre']]],
  mruczka: ['2 miesięcy','Łagodna kotka, która lubi odpoczywać na kolanach i szuka spokojnego domu.',[[30,'Niska'],[80,'Przyjazna'],[65,'Z kotami'],[90,'Bardzo dobre']]],
  fafik: ['8 miesięcy','Spokojny senior, który potrzebuje odpoczynku i łagodnych spacerów.',[[25,'Niska'],[50,'Ostrożny'],[45,'Wybiórczo'],[65,'Pod kontrolą']]],
  luna: ['1 miesiąca','Ciekawska i energiczna, chętnie uczy się nowych komend.',[[90,'Wysoka'],[70,'Przyjazna'],[75,'Z psami'],[95,'Bardzo dobre']]],
  tygrys: ['3 miesięcy','Niezależny kot, który lubi zabawę i dobrze dogaduje się z dziećmi.',[[60,'Umiarkowana'],[85,'Przyjazny'],[40,'Wybiórczo'],[90,'Bardzo dobre']]],
  kropka: ['5 miesięcy','Przytulaśna i spokojna, dobrze odnajduje się w mieszkaniu.',[[30,'Niska'],[80,'Przyjazna'],[65,'Z psami'],[85,'Dobre']]],
  puszek: ['1 miesiąca','Młody kot pełen energii, potrzebuje zabawy i towarzystwa.',[[90,'Wysoka'],[75,'Przyjazny'],[85,'Z kotami'],[90,'Bardzo dobre']]],
  reksio: ['3 miesięcy','Aktywny pies, świetny kompan do biegania i długich spacerów.',[[95,'Wysoka'],[65,'Przyjazny'],[70,'Z psami'],[95,'Bardzo dobre']]],
  tofik: ['2 miesięcy','Królik potrzebujący przestrzeni do ruchu i spokojnej codziennej opieki.',[[55,'Umiarkowana'],[50,'Ostrożny'],[40,'Wybiórczo'],[85,'Dobre']]],
  mila: ['6 miesięcy','Spokojna kotka, która ceni ciszę i łagodne towarzystwo.',[[20,'Niska'],[45,'Ostrożna'],[55,'Z kotami'],[80,'Dobre']]]
};
ANIMALS_DATA.forEach(animal => {
  const [stay, description, traits] = PROFILE_DETAILS[animal.id];
const tags = animal.species === 'Inne'
    ? ['Zaszczepiony']
    : animal.ageGroup === 'Młody'
      ? (animal.gender === 'samica' ? ['Zaszczepiona', 'Zaczipowana'] : ['Zaszczepiony', 'Zaczipowany'])
      : (animal.gender === 'samica' ? ['Zaszczepiona', 'Wysterylizowana', 'Zaczipowana'] : ['Zaszczepiony', 'Wykastrowany', 'Zaczipowany']);
  animal.profile = { stay, description, traits, tags };
});

ROUTES.donate = 'donate.html';

// Organization details for the donation module
const DONATION_CONFIG = {
  organization: 'Fundacja PawMatch',
  recipient: 'Fundacja PawMatch, ul. Przykładowa 1, 30-001 Kraków',
  iban: 'PL 12 3456 7890 0000 0000 1234 5678',
  krs: '0000123456',
  amounts: [20, 50, 100],
  petIds: ['burek', 'fafik', 'mruczka']
};
