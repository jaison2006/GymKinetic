export const NAV_LINKS = [
  { id: 'about', label: 'The club' },
  { id: 'difference', label: 'Why Kinetic' },
  { id: 'experience', label: 'Train' },
  { id: 'locations', label: 'Clubs' },
  { id: 'membership', label: 'Membership' },
];

export const HERO_STATS = [
  { to: 3, suffix: '', label: 'New York clubs' },
  { to: 60, suffix: '+', label: 'Classes every week' },
  { to: 2000, suffix: '+', label: 'Members and counting' },
  { to: 4.9, decimals: 1, suffix: '/5', label: 'Average member rating' },
];

export const CLUBS = [
  {
    id: 'soho',
    index: '01',
    name: 'SoHo',
    area: 'Downtown Manhattan',
    tagline: 'Our flagship loft.',
    description: 'Cast-iron columns, tall windows and a strength floor built for serious work.',
    address: '118 Greene Street, New York, NY 10012',
    shortAddress: '118 Greene St, SoHo',
    phone: '(212) 555-0142',
    image: '/images/soho.webp',
    imageAlt: 'Sunlit SoHo loft gym with brick walls, arched windows and wooden plyo boxes',
    hoursLabel: 'Mon–Fri 5:30am–10pm · Sat–Sun 7am–8pm',
    weekdays: [5.5, 22],
    weekend: [7, 20],
    amenities: ['Strength floor', 'Recovery suite', 'Boxing'],
  },
  {
    id: 'williamsburg',
    index: '02',
    name: 'Williamsburg',
    area: 'Brooklyn',
    tagline: 'A warehouse with a pulse.',
    description: "A boxing ring, a sled track and Brooklyn's loudest run club.",
    address: '74 North 6th Street, Brooklyn, NY 11249',
    shortAddress: '74 N 6th St, Williamsburg',
    phone: '(718) 555-0186',
    image: '/images/williamsburg.webp',
    imageAlt: 'Industrial Williamsburg gym with a boxing ring, heavy bags and sunset light',
    hoursLabel: 'Mon–Fri 5am–11pm · Sat–Sun 7am–9pm',
    weekdays: [5, 23],
    weekend: [7, 21],
    amenities: ['Boxing ring', 'Sled track', 'Run club'],
  },
  {
    id: 'flatiron',
    index: '03',
    name: 'Flatiron',
    area: 'Midtown Manhattan',
    tagline: 'Soft light. Sharp focus.',
    description: 'Reformers, free weights and a mobility lab in a calm, central studio.',
    address: '32 West 20th Street, New York, NY 10011',
    shortAddress: '32 W 20th St, Flatiron',
    phone: '(212) 555-0173',
    image: '/images/flatiron.webp',
    imageAlt: 'Minimal cream Flatiron studio with Pilates reformers, arched windows and olive trees',
    hoursLabel: 'Mon–Fri 6am–9pm · Sat–Sun 8am–7pm',
    weekdays: [6, 21],
    weekend: [8, 19],
    amenities: ['Pilates studio', 'Mobility lab', 'Recovery suite'],
  },
];

export const TRAINING = [
  {
    id: 'strength',
    index: '01',
    name: 'Strength',
    tagline: 'Lift with confidence.',
    image: '/images/coaching.webp',
    imageAlt: 'A coach guiding a member through a barbell deadlift in a sunlit gym',
    description:
      'From your first barbell to your next personal best. Coached in groups of eight or fewer, with a plan written for the day and scaled to you.',
    meta: [
      { value: '50', label: 'minutes' },
      { value: '8', label: 'max spots' },
      { value: 'All', label: 'levels' },
    ],
    highlights: ['Barbell basics', 'Squat · hinge · press · pull', 'Film review on request'],
  },
  {
    id: 'conditioning',
    index: '02',
    name: 'Conditioning',
    tagline: 'Build an engine.',
    image: '/images/class.webp',
    imageAlt: 'A small group conditioning class pushing sleds in a dark studio',
    description:
      'Sleds, rowers, ski ergs and smart intervals. High effort, low impact on your joints, and a crew that pushes you through the last round.',
    meta: [
      { value: '45', label: 'minutes' },
      { value: '10', label: 'max spots' },
      { value: 'Mid', label: 'intensity' },
    ],
    highlights: ['Sled tracks & rowers', 'Heart-rate zones', 'Scaled for every level'],
  },
  {
    id: 'boxing',
    index: '03',
    name: 'Boxing',
    tagline: 'Find your fight.',
    image: '/images/williamsburg.webp',
    imageAlt: 'Boxing ring and heavy bags inside the Williamsburg club',
    description:
      'Footwork, pad rounds and heavy-bag work in a real ring. No sparring required — just sharper movement and a clearer head.',
    meta: [
      { value: '45', label: 'minutes' },
      { value: '8', label: 'max spots' },
      { value: 'All', label: 'levels' },
    ],
    highlights: ['Real ring, no sparring', 'Pad work every class', 'Gloves provided'],
  },
  {
    id: 'pilates',
    index: '04',
    name: 'Dynamic Pilates',
    tagline: 'Move from the core.',
    image: '/images/flatiron.webp',
    imageAlt: 'Calm Pilates studio with reformers and natural light in Flatiron',
    description:
      'A controlled, low-impact burn on the reformers. Build deep core strength, better posture and mobility that carries into everything else.',
    meta: [
      { value: '50', label: 'minutes' },
      { value: '6', label: 'max spots' },
      { value: 'All', label: 'levels' },
    ],
    highlights: ['Reformer flows', 'Core & posture focus', 'Small, hands-on class'],
  },
  {
    id: 'recovery',
    index: '05',
    name: 'Recover & Reset',
    tagline: 'Come back stronger.',
    image: '/images/recovery.webp',
    imageAlt: 'Recovery lounge with a cedar sauna and stainless steel cold plunge',
    description:
      'Sauna, cold plunge, compression boots and guided mobility. Recovery is built into your membership, not sold to you as an extra.',
    meta: [
      { value: '30+', label: 'minutes' },
      { value: 'Open', label: 'studio hours' },
      { value: 'All', label: 'members' },
    ],
    highlights: ['Cedar sauna', 'Cold plunge', 'Guided mobility flow'],
  },
];

export const DIFFERENTIATORS = [
  {
    id: 'coached',
    icon: 'users',
    index: '01',
    title: 'Coached, never crowded.',
    body: 'Every small-group session is capped at 8 people. Real cues, real attention and no queue for a rack.',
    accent: '8 people. Max.',
  },
  {
    id: 'recovery',
    icon: 'snowflake',
    index: '02',
    title: 'Recovery is included.',
    body: 'Sauna, cold plunge and compression boots. You recover at the club, not on your living room floor.',
    accent: 'Recovery suite · Included',
  },
  {
    id: 'plan',
    icon: 'activity',
    index: '03',
    title: 'A plan that adapts.',
    body: 'Quarterly movement check-ins and coaches who remember your goals, your niggles and your last PB.',
  },
  {
    id: 'contracts',
    icon: 'unlock',
    index: '04',
    title: 'No lock-in. Ever.',
    body: 'Monthly memberships you can freeze or cancel in two taps. We earn your stay every single month.',
  },
  {
    id: 'clubs',
    icon: 'key',
    index: '05',
    title: 'One key, three clubs.',
    body: 'SoHo, Williamsburg and Flatiron. Your training follows you across the city, not the other way around.',
  },
  {
    id: 'community',
    icon: 'heart',
    index: '06',
    title: 'More than a gym.',
    body: 'Run clubs, monthly socials, workshops and a community that actually shows up for each other.',
  },
];

export const JOINING_BONUSES = [
  {
    title: 'Free movement assessment',
    detail: 'A 45-minute screen with a coach to map your starting point. Worth $95.',
  },
  {
    title: 'Your first week of sessions, free',
    detail: 'Try strength, conditioning, boxing, Pilates and recovery on us. Worth $75.',
  },
  {
    title: '$0 joining fee',
    detail: 'Normally $75. Waived for every new member who joins this month.',
  },
  {
    title: 'Two guest passes for month one',
    detail: 'Bring a friend to train beside you. Good sessions are better shared.',
  },
];

export const PLANS = [
  {
    id: 'offpeak',
    name: 'Off-Peak',
    monthly: 59,
    annual: 50,
    tagline: 'For smart schedules and busy weeks.',
    features: [
      'Home club access, Mon–Fri 10am–4pm & after 8pm, plus all weekend',
      '4 small-group sessions every month',
      'Full gym floor and Kinetic app workouts',
      'No lock-in contract',
    ],
    cta: 'Choose Off-Peak',
  },
  {
    id: 'unlimited',
    name: 'Unlimited',
    monthly: 109,
    annual: 93,
    tagline: 'Our most popular way to train.',
    featured: true,
    features: [
      'Full access to your home club, every open hour',
      'Unlimited small-group sessions',
      'Recovery suite · 2 visits each week',
      'Quarterly movement check-in',
      '2 guest passes every month',
    ],
    cta: 'Choose Unlimited',
  },
  {
    id: 'signature',
    name: 'Signature',
    monthly: 169,
    annual: 144,
    tagline: 'The whole city, on your key.',
    features: [
      'All three clubs, every open hour',
      'Unlimited sessions and open gym',
      'Unlimited recovery suite access',
      'One 1:1 coaching session every month',
      'Priority booking and 4 guest passes a month',
    ],
    cta: 'Choose Signature',
  },
];

export const SESSION_OPTIONS = [
  'Free intro & gym tour',
  ...TRAINING.map((item) => item.name),
];

export const INTEREST_OPTIONS = [
  'Free intro & gym tour',
  'Off-Peak membership',
  'Unlimited membership',
  'Signature membership',
  'Just exploring',
];

export const EXPERIENCE_OPTIONS = [
  'New to training',
  'Getting back into it',
  'Confident in the gym',
];

export const TIME_SLOTS = [
  { value: '06:00', label: '6:00 AM' },
  { value: '07:30', label: '7:30 AM' },
  { value: '09:00', label: '9:00 AM' },
  { value: '12:00', label: '12:00 PM' },
  { value: '17:30', label: '5:30 PM' },
  { value: '19:00', label: '7:00 PM' },
];
