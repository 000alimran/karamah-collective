// All site copy lives here so it can be edited (and later translated) in one place.
// Source: the current karamahcollective.com site and the Karamah Brand Guidelines v1.0 (Sept 2026),
// rewritten in the guideline voice: compassionate, approachable, respectful.

export const site = {
  name: 'Karamah Collective',
  tagline: 'Dignity at every step.',
  description:
    'Community-powered support for Muslims in Finland. Clear information, practical guidance and compassionate connections.',
  location: 'Helsinki, Finland',
  legalName: 'Karamah Collective ry',
  businessId: '3649490-3',
  address: 'Kuurinkallio 11 D 22, 02750 Espoo',
  manarahUrl: 'https://maps.karamahcollective.com',
  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/karamah.collective/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/karamah-collective/' },
  ],
};

export const nav = [
  { href: '/about', label: 'About' },
  { href: '/programs/janazah', label: 'Janazah' },
  { href: '/programs/manarah', label: 'Manarah' },
  { href: '/programs/fajr-journal-club', label: 'Fajr Journal Club' },
  { href: '/programs/neurodiverse-muslims', label: 'Neurodiverse Muslims' },
  { href: '/get-involved', label: 'Get involved' },
];

// Hero "What do you need today?" chooser
export const needs = [
  {
    id: 'loss',
    label: 'A loved one has passed away',
    short: 'End-of-life support',
    calm: true,
    intro:
      'We are sorry for your loss. You do not have to work this out alone. Here is where we can help first.',
    steps: [
      'Tell us what you need, in your own words and language.',
      'We share what usually happens next in Finland, step by step.',
      'We connect you with people who can help with the practical side.',
    ],
    cta: { label: 'Request Janazah support', href: '/contact?topic=janazah' },
    more: { label: 'About the Janazah Initiative', href: '/programs/janazah' },
  },
  {
    id: 'find',
    label: 'I want to find a mosque or halal place',
    short: 'Places near you',
    intro: 'Manarah is our free community map of mosques, prayer spaces, halal food and services.',
    steps: [
      'Open Manarah and search or filter by what you need.',
      'Check prayer times and get walking or transit directions.',
      'Know a place we are missing? Suggest it in a minute.',
    ],
    cta: { label: 'Open Manarah', href: 'https://maps.karamahcollective.com', external: true },
    more: { label: 'About Manarah', href: '/programs/manarah' },
  },
  {
    id: 'belong',
    label: 'I want to learn and meet people',
    short: 'Community',
    intro: 'Belonging grows through shared knowledge. Our Fajr Journal Club is an easy place to start.',
    steps: [
      'Join a relaxed reading circle that fits a busy week.',
      'Read, reflect and grow together with other sisters.',
      'Come to events as the club grows into a community open to all.',
    ],
    cta: { label: 'Join the Fajr Journal Club', href: '/contact?topic=fajr' },
    more: { label: 'About the club', href: '/programs/fajr-journal-club' },
  },
  {
    id: 'neuro',
    label: 'Support for neurodivergent Muslims',
    short: 'Neurodiversity',
    intro: 'We build resources with neurodivergent Muslims, not just for them.',
    steps: [
      'Share your experience through our community surveys.',
      'Join workshops designed to be comfortable and low-pressure.',
      'Find resources shaped by neurodivergent voices.',
    ],
    cta: { label: 'Get in touch', href: '/contact?topic=neuro' },
    more: { label: 'About Neurodiverse Muslims', href: '/programs/neurodiverse-muslims' },
  },
  {
    id: 'help',
    label: 'I want to help or volunteer',
    short: 'Give your time',
    intro: 'Every initiative here runs on people who care. There is a place for your skills.',
    steps: [
      'Tell us what you are good at and how much time you have.',
      'We match you with a program that needs it.',
      'You help, and we make sure you are supported too.',
    ],
    cta: { label: 'Volunteer with us', href: '/contact?topic=volunteer' },
    more: { label: 'Ways to get involved', href: '/get-involved' },
  },
];

// Scroll journey: one day, from Fajr to Isha
export const journey = [
  {
    step: '01',
    time: 'Fajr · Dawn',
    ar: 'الفجر',
    title: 'Begin with knowledge',
    text: 'A few pages, a shared reflection, a circle of sisters who keep each other going. The Fajr Journal Club starts small, like the dawn.',
    program: 'Fajr Journal Club',
    slug: 'fajr-journal-club',
    href: '/programs/fajr-journal-club',
  },
  {
    step: '02',
    time: 'Duha · Morning',
    ar: 'الضحى',
    title: 'Find your way',
    text: 'New city, new routine, a place to pray. Manarah maps the mosques, prayer spaces, halal food and services around you.',
    program: 'Manarah',
    slug: 'manarah',
    href: '/programs/manarah',
  },
  {
    step: '03',
    time: 'Asr · Afternoon',
    ar: 'العصر',
    title: 'Belong as you are',
    text: 'Community should have room for every mind. Neurodiverse Muslims centres the voices that are too often left out.',
    program: 'Neurodiverse Muslims',
    slug: 'neurodiverse-muslims',
    href: '/programs/neurodiverse-muslims',
  },
  {
    step: '04',
    time: 'Isha · Night',
    ar: 'العشاء',
    title: 'Farewell with dignity',
    text: 'When a life ends, families deserve clarity and care. The Janazah Initiative stays with them through that night.',
    program: 'Janazah Initiative',
    slug: 'janazah',
    href: '/programs/janazah',
  },
];

export const values = [
  { title: 'Dignity', ar: 'كرامة', text: 'We honour every person, in everyday questions and in the hardest moments.' },
  { title: 'Clarity', ar: 'وضوح', text: 'Plain, honest information that helps people understand their options.' },
  { title: 'Belonging', ar: 'انتماء', text: 'Shared knowledge and real relationships, so no one stands alone.' },
  { title: 'Service', ar: 'خدمة', text: 'Useful action over words. We measure ourselves by the next step we make easier.' },
];

export const focusAreas = [
  { title: 'Multilingual guidance', text: 'Information and education people can understand in their own language.' },
  { title: 'Partnerships across Finland', text: 'Working with mosques, communities, organisations and authorities.' },
  { title: 'Mapping what exists', text: 'Facilities, processes and services, made visible and easy to find.' },
  { title: 'Advocacy', text: 'Speaking with communities and authorities about the infrastructure Muslims need.' },
];

export const principles = [
  'We listen first.',
  'We share resources openly.',
  'We collaborate instead of working in silos.',
  'We act from faith, anchored in dignity.',
];

export const programs = {
  janazah: {
    slug: 'janazah',
    name: 'Janazah Initiative',
    ar: 'جنازة',
    photo: 'dua',
    kicker: 'Flagship program · End-of-life support',
    calm: true,
    lead: 'Faith-aligned end-of-life guidance for families in Finland, and advocacy for the services our communities need.',
    vision: 'Comprehensive and accessible Islamic end-of-life services across Finland.',
    mission: [
      'Support bereaved families with clear, compassionate guidance.',
      'Help develop washing spaces, equipment and facilities.',
      'Secure funding for long-term infrastructure.',
      'Grow community participation in Islamic burial services.',
    ],
    stats: [
      { value: 120000, suffix: '+', label: 'Muslims estimated to live in Finland', source: 'Estimate of 120,000–130,000, Verkkouutiset, 2022' },
      { value: 28512, label: 'registered members of an Islamic community', source: 'Statistics Finland, table 11rx, 31 Dec 2025' },
    ],
    statsNote:
      'The gap between these numbers matters: registration can affect how burial arrangements are processed.',
    challenges: [
      { title: 'Scattered information', text: 'Families often do not know where to start or who to call.' },
      { title: 'Limited facilities', text: 'Washing spaces, equipment and access are not available everywhere.' },
      { title: 'High costs', text: 'Funeral costs can add weight to an already difficult time.' },
    ],
    building: [
      { title: 'Next-steps checklist', text: 'What to do in the first hours and days, in plain words.' },
      { title: 'Orientation to Finnish processes', text: 'How local procedures work, and where faith requirements fit in.' },
      { title: 'Community connections', text: 'Practical help and trained volunteers when families need them.' },
      { title: 'Advocacy', text: 'Working with authorities and partners on lasting infrastructure.' },
    ],
    goals: {
      now: ['Share information packets and educational material.', 'Build partnerships with mosques and organisations.'],
      later: ['Secure long-term funding.', 'Develop burial infrastructure.', 'Build lasting relationships with authorities.'],
    },
    note: 'We offer community information and coordination. We do not provide legal services or religious rulings. In a medical emergency, call 112.',
    ctas: [
      { label: 'Request Janazah support', href: '/contact?topic=janazah', primary: true },
      { label: 'Volunteer for Janazah', href: '/contact?topic=volunteer' },
    ],
  },
  manarah: {
    slug: 'manarah',
    name: 'Manarah',
    ar: 'منارة',
    photo: 'mosque',
    kicker: 'Community map',
    lead: 'A free, community-verified map of mosques, prayer spaces, halal food and Muslim-friendly services. Starting in the Helsinki area and growing across Finland.',
    features: [
      { title: 'Search and filter', text: 'Daily prayers, Jumu‘ah, sisters’ section, halal food and more.' },
      { title: 'Directions', text: 'Walking and public transport routes to every place.' },
      { title: 'Prayer times', text: 'Daily prayer times, right where you need them.' },
      { title: 'Community edits', text: 'Suggest a new place or a correction in a minute.' },
    ],
    note: 'Listings come from the community and may change. Please check details with the place before you go.',
    ctas: [
      { label: 'Open Manarah', href: 'https://maps.karamahcollective.com', primary: true, external: true },
      { label: 'Suggest a place', href: '/contact?topic=manarah' },
    ],
  },
  'fajr-journal-club': {
    slug: 'fajr-journal-club',
    name: 'Fajr Journal Club',
    ar: 'فجر',
    photo: 'reading',
    kicker: 'Community program',
    lead: 'A low-pressure Islamic book club for busy women who want to keep learning. Read, reflect and grow, together.',
    features: [
      { title: 'Low threshold', text: 'No pressure to finish every page. Come as you are.' },
      { title: 'Self-improvement', text: 'Books chosen for real life, faith and character.' },
      { title: 'Sisterhood', text: 'A circle of women who encourage each other.' },
      { title: 'Growing', text: 'Events and a membership model, opening to all.' },
    ],
    ctas: [{ label: 'Join the club', href: '/contact?topic=fajr', primary: true }],
  },
  'neurodiverse-muslims': {
    slug: 'neurodiverse-muslims',
    name: 'Neurodiverse Muslims',
    ar: 'تنوّع',
    photo: 'children',
    kicker: 'Community program',
    lead: 'Surveys, workshops and resources centred on neurodivergent voices, so faith communities have room for every mind.',
    features: [
      { title: 'Listen', text: 'Community surveys that let people describe their own experience.' },
      { title: 'Gather', text: 'Workshops designed to be comfortable, predictable and low-pressure.' },
      { title: 'Share', text: 'Resources for individuals, families, mosques and organisers.' },
      { title: 'Change', text: 'Practical steps for more accessible spaces and events.' },
    ],
    ctas: [{ label: 'Share your experience', href: '/contact?topic=neuro', primary: true }],
  },
};

export const programList = [
  programs.janazah,
  programs.manarah,
  programs['fajr-journal-club'],
  programs['neurodiverse-muslims'],
];

export const topics = [
  { id: 'general', label: 'General question' },
  { id: 'janazah', label: 'Request Janazah support' },
  { id: 'volunteer', label: 'Volunteer' },
  { id: 'manarah', label: 'Manarah: suggest a place or edit' },
  { id: 'fajr', label: 'Fajr Journal Club' },
  { id: 'neuro', label: 'Neurodiverse Muslims' },
  { id: 'partner', label: 'Partnership' },
  { id: 'donate', label: 'Donate' },
];

// Placeholder photos (Unsplash License, free to use) until Karamah shares its own.
// Swap the src for Karamah's photos; keep the alt text honest.
const U = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&q=70`;
export const photos = {
  helsinkiWalk: { src: U('photo-1677877639691-7b8fd884e041'), alt: 'A person walking down a snowy street in Helsinki', credit: 'Abdur Ahmanus' },
  helsinkiHarbour: { src: U('photo-1641237608414-f90192f9b380'), alt: 'A boat moored on the Helsinki waterfront in winter', credit: 'Illia Panasenko' },
  prayer: { src: U('photo-1575751639353-e292e76daca3'), alt: 'Worshippers praying together outside a mosque', credit: 'Levi Meir Clancy' },
  mosque: { src: U('photo-1761939998833-7a746e01f31f'), alt: 'A man praying in a mosque as sunlight falls through the windows', credit: 'Alim' },
  reading: { src: U('photo-1629637980312-17ca9ed52f29'), alt: 'A woman in a white hijab reading a book', credit: 'Iqra Ali' },
  dua: { src: U('photo-1779687581646-ac864e363dfa'), alt: 'Two hands held open in prayer', credit: 'Madrosah Sunnah' },
  children: { src: U('photo-1712249237537-8c5a0420653b'), alt: 'Children sitting together in a mosque', credit: 'Aldin Nasrun' },
};

// The dots story on the home page. Each figure keeps its source.
export const population = {
  estimate: 120000,
  registered: 28512,
  perDot: 100,
  estimateSource: 'Estimate of 120,000–130,000 Muslims in Finland: Verkkouutiset, 2022 (via Wikipedia, Islam in Finland).',
  registeredSource: 'Members of Islamic communities: Statistics Finland, table 11rx, 31 Dec 2025.',
};

// A long story: Muslims have been part of Helsinki for more than a century.
// Source for every line: "Tatars in Helsinki", History of Helsinki, City of Helsinki (Sabira Ståhlberg, 2026).
export const history = {
  source: 'Tatars in Helsinki, History of Helsinki website, City of Helsinki (Sabira Ståhlberg, 2026).',
  sourceUrl: 'https://historia.hel.fi/en/ilmiot/helsinki-residents/tatars-in-helsinki',
  items: [
    { when: '1860s', text: 'Tatar merchants begin moving to Finland, a migration that continues into the 1940s.' },
    { when: '1910s', text: 'The Helsinki community is large enough to arrange teaching in Tatar for its children.' },
    { when: '1925', text: 'The first Islamic congregation in Finland is founded.' },
    { when: '1963', text: 'Prayer in the newly built mosque on Fredrikinkatu, in the heart of Helsinki.' },
  ],
};
