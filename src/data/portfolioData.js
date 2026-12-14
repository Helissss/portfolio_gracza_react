export const gamesData = [
  {
    id: 1,
    title: 'League of Legends',
    category: 'moba',
    meta: 'Riot Games · 2009 · MOBA',
    description: 'Drużynowa gra strategiczna 5 na 5, w której liczy się współpraca, znajomość bohaterów i szybkie decyzje.',
    rating: 8,
    img: 'img/league-of-legends.jpg',
    alt: "Grafika z gry League of Legends – bohaterowie na Summoner's Rift"
  },
  {
    id: 2,
    title: 'Elden Ring',
    category: 'soulslike',
    meta: 'FromSoftware · 2022 · Action RPG',
    description: "Ogromny otwarty świat stworzony we współpracy z George'em R.R. Martinem. Eksploracja i wymagające walki z bossami.",
    rating: 10,
    img: 'img/elden-ring.jpg',
    alt: 'Grafika z gry Elden Ring – rycerz stojący przed Drzewem Erdtree'
  },
  {
    id: 3,
    title: 'Dark Souls III',
    category: 'soulslike',
    meta: 'FromSoftware · 2016 · Action RPG',
    description: 'Mroczne i szybsze od poprzedniczek zwieńczenie trylogii, z pamiętnymi bossami i klimatycznymi lokacjami.',
    rating: 9,
    img: 'img/dark-souls-3.jpg',
    alt: 'Grafika z gry Dark Souls III – rycerz w płonącej i zniszczonej zbroi na tle pomarańczowo-żółtego nieba i ruin'
  },
  {
    id: 4,
    title: 'Sekiro: Shadows Die Twice',
    category: 'soulslike',
    meta: 'FromSoftware · 2019 · Action-adventure',
    description: 'Walka oparta na parowaniu i postawie przeciwnika. Wymaga perfekcyjnego wyczucia czasu i dużo cierpliwości.',
    rating: 10,
    img: 'img/sekiro.jpg',
    alt: 'Grafika z gry Sekiro – wojownik z protezą ramienia w feudalnej Japonii'
  },
  {
    id: 5,
    title: 'Geometry Dash',
    category: 'platformowka',
    meta: 'RobTop Games · 2013 · Platformówka rytmiczna',
    description: 'Skacz w rytm muzyki i omijaj przeszkody. Prosta zasada, ale poziomy potrafią być ekstremalnie trudne.',
    rating: 8,
    img: 'img/geometry-dash.jpg',
    alt: 'Zrzut ekranu z gry Geometry Dash – kolorowy sześcian skaczący między kolcami'
  },
  {
    id: 6,
    title: 'Undertale',
    category: 'fabularna',
    meta: 'Toby Fox · 2015 · RPG',
    description: 'Gra, w której nie musisz nikogo zabijać. Świetna muzyka, humor i fabuła zależna od Twoich decyzji.',
    rating: 9,
    img: 'img/undertale.jpg',
    alt: 'Zrzut ekranu z gry Undertale – czerwone serce w walce na turowej planszy'
  },
  {
    id: 7,
    title: 'Half-Life 2',
    category: 'fabularna',
    meta: 'Valve · 2004 · FPS',
    description: 'Klasyk, który zmienił gatunek strzelanek. Fizyka, narracja i legendarny Gravity Gun.',
    rating: 9,
    img: 'img/half-life-2.jpg',
    alt: 'Grafika z gry Half-Life 2 – Gordon Freeman z łomem w mieście City 17'
  }
];

export const faqData = [
  {
    question: 'Która gra była dla mnie najtrudniejsza?',
    answer: 'Sekiro: Shadows Die Twice – ze względu na wymagający system walki oparty na precyzyjnym parowaniu ciosów, który nie wybacza błędów i wymaga pełnego skupienia.'
  },
  {
    question: 'Jaki jest mój najtrudniejszy boss?',
    answer: 'Płonący Byk (Blazing Bull) z Sekiro – to starcie dało mi mocno w kość, ale pokonanie go po wielu próbach dało ogromną satysfakcję.'
  },
  {
    question: 'Jaką rangę mam w League of Legends?',
    answer: 'Moja ranga to Platyna 2. Moją ulubioną rolą jest strzelec a najczęściej wybieraną postacią jest Twitch.'
  },
  {
    question: 'Który poziom w Geometry Dash udało mi się ukończyć?',
    answer: "Nine Circles stworzony przez Zobros'a."
  }
];

export const quizData = [
  {
    id: 'q1',
    question: '1. Kto stworzył Undertale?',
    options: [
      { value: 'a', label: 'Hidetaka Miyazaki' },
      { value: 'b', label: 'Toby Fox' },
      { value: 'c', label: 'Gabe Newell' }
    ],
    correct: 'b'
  },
  {
    id: 'q2',
    question: '2. Jakie narzędzie jest symbolem Half-Life 2?',
    options: [
      { value: 'a', label: 'Gravity Gun' },
      { value: 'b', label: 'Portal Gun' },
      { value: 'c', label: 'Grappling Hook' }
    ],
    correct: 'a'
  },
  {
    id: 'q3',
    question: '3. Które studio stworzyło Sekiro, Elden Ring i Dark Souls III?',
    options: [
      { value: 'a', label: 'Riot Games' },
      { value: 'b', label: 'Valve' },
      { value: 'c', label: 'FromSoftware' }
    ],
    correct: 'c'
  }
];