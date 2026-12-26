import type {
  Article,
  CategoryInfo,
  CategorySlug,
  GearProduct,
  MarathonEvent,
} from '@/types';

type RawDemoArticle = Omit<
  Article,
  'status' | 'originalLanguage' | 'sourceId' | 'sourceName'
>;

/**
 * Demonstration editorial content for PACE MAGAZINE — Phase 03.
 * All demo articles, quotes, author names, dates, events, and products are
 * illustrative placeholder entries clearly flagged with `status: 'demo'`.
 */
const RAW_DEMO_ARTICLES: RawDemoArticle[] = [
  {
    id: 'art-01',
    slug: 'breaking-the-autumn-wall-marathon-strategy',
    category: 'marathons',
    featured: true,
    popular: true,
    isDemo: true,
    tag: {
      en: 'LONG READ · DEMO',
      fr: 'GRAND FORMAT · DÉMO',
    },
    title: {
      en: 'Inside the Modern Negative Split: How Sub-2:40 Amateurs Pace the Final 10K',
      fr: 'Au cœur du negative split moderne : comment les amateurs sous 2h40 gèrent les 10 derniers kilomètres',
    },
    excerpt: {
      en: 'A demonstration analysis exploring fueling rhythm, cadence drift, and heart-rate control across fast autumn city marathons.',
      fr: 'Une analyse de démonstration explorant la nutrition, la dérive de cadence et le contrôle cardiaque sur les marathons urbains rapides.',
    },
    author: 'Claire Laurent',
    authorRole: {
      en: 'Senior Road Correspondent (Demo)',
      fr: 'Rédactrice route (Démo)',
    },
    publishedAt: '2026-12-22',
    readingTimeMinutes: 7,
    imageUrl:
      'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=1600&q=85',
    imageAlt: {
      en: 'Distance runners moving through an open road at sunrise',
      fr: 'Coureurs de fond progressant sur une route ouverte au lever du soleil',
    },
    imageCaption: {
      en: 'Illustrative demo photograph — open road marathon pacing at dawn.',
      fr: 'Photographie de démonstration — allure marathon sur route à l’aube.',
    },
    sections: [
      {
        heading: {
          en: 'Why restraint at kilometer 10 matters',
          fr: 'Pourquoi la retenue au 10e kilomètre fait la différence',
        },
        paragraphs: [
          {
            en: 'Most marathon blow-ups are decided long before the final bridge or avenue appears. In this demonstration breakdown, disciplined athletes deliberately hold back roughly two to three seconds per kilometer during the opening flat loop to protect glycogen reserves.',
            fr: 'La plupart des fins de marathon difficiles se décident bien avant le 30e kilomètre. Dans cette analyse de démonstration, les coureurs disciplinés retiennent volontairement deux à trois secondes au kilomètre durant la première boucle plate pour préserver leurs réserves de glycogène.',
          },
          {
            en: 'When adrenaline peaks beneath the start gantry, effort perception often masks true metabolic cost. Watching heart-rate drift rather than chasing a pack guarantees a smoother transition into race rhythm after 21.1 km.',
            fr: 'Lorsque l’adrénaline monte sous l’arche de départ, la sensation d’effort masque souvent le coût métabolique réel. Surveiller la dérive cardiaque plutôt que suivre un groupe trop rapide assure une transition plus fluide après le semi-marathon.',
          },
        ],
      },
      {
        heading: {
          en: 'The 25 km to 35 km decision zone',
          fr: 'La zone décisive du 25e au 35e kilomètre',
        },
        paragraphs: [
          {
            en: 'Consistent carbohydrate intake practiced during Sunday long runs reduces late-stage cadence collapse. Even small drops in stride turnover amplify muscular tension when legs begin to fatigue.',
            fr: 'Une prise régulière de glucides répétée durant les sorties longues du dimanche limite la chute de cadence en fin de course. La moindre baisse de fréquence amplifie la tension musculaire lorsque la fatigue s’installe.',
          },
        ],
      },
    ],
  },
  {
    id: 'art-02',
    slug: 'super-shoe-geometry-2027-preview',
    category: 'gear',
    popular: true,
    isDemo: true,
    title: {
      en: 'Carbon Plate Geometry vs. Foam Density: What Our Demo Lab Test Measures',
      fr: 'Géométrie carbone vs densité de mousse : ce que mesure notre protocole démo',
    },
    excerpt: {
      en: 'How rocker stiffness and dual-density midsoles influence leg fatigue between kilometer 25 and the finish line.',
      fr: 'Comment la rigidité du rocker et les semelles double densité influencent la fatigue musculaire après le 25e kilomètre.',
    },
    author: 'Marcus Lindholm',
    authorRole: {
      en: 'Gear & Lab Editor (Demo)',
      fr: 'Rédacteur équipement (Démo)',
    },
    publishedAt: '2026-12-20',
    readingTimeMinutes: 6,
    imageUrl:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80',
    imageAlt: {
      en: 'Close-up of a performance running shoe on a dark surface',
      fr: 'Gros plan sur une chaussure de course performante sur fond sombre',
    },
    imageCaption: {
      en: 'Demo studio illustration highlighting modern high-stack road footwear.',
      fr: 'Illustration de démonstration mettant en valeur les chaussures route modernes.',
    },
    sections: [
      {
        heading: {
          en: 'Beyond pure rebound',
          fr: 'Au-delà du simple rebond',
        },
        paragraphs: [
          {
            en: 'Early super-shoes focused heavily on soft, bouncy foams paired with aggressive curves. The newer generation balances lateral stability with tuned forefoot geometry so runners maintain economical form late in a marathon.',
            fr: 'Les premières chaussures carbone misaient surtout sur des mousses très souples. La nouvelle génération équilibre stabilité latérale et géométrie avant-pied pour conserver une foulée économique en fin de marathon.',
          },
        ],
      },
      {
        heading: {
          en: 'Choosing by cadence and landing pattern',
          fr: 'Choisir selon sa cadence et son attaque de pied',
        },
        paragraphs: [
          {
            en: 'In this illustrative overview, heel strikers often benefit from wider rearfoot platforms, while midfoot runners respond strongly to firmer rockered transitions at threshold pace.',
            fr: 'Dans cet aperçu illustratif, les coureurs talonnant apprécient une base arrière plus large, tandis que les appuis médio-pied tirent parti d’un rocker plus ferme à allure seuil.',
          },
        ],
      },
    ],
  },
  {
    id: 'art-03',
    slug: 'alpine-ridge-night-training-utmb-prep',
    category: 'trail',
    popular: true,
    isDemo: true,
    title: {
      en: 'High-Altitude Night Loops: Building Technical Confidence for Alpine Ultras',
      fr: 'Boucles nocturnes en altitude : gagner en aisance technique pour les ultras alpins',
    },
    excerpt: {
      en: 'Structured dusk-to-dawn sessions, headlamp ergonomics, and descending mechanics for 100-mile mountain runners.',
      fr: 'Séances structurées du crépuscule à l’aube, ergonomie de frontale et technique de descente pour l’ultra-trail.',
    },
    author: 'Tomasz Nowak',
    authorRole: {
      en: 'Mountain & Trail Editor (Demo)',
      fr: 'Rédacteur montagne et trail (Démo)',
    },
    publishedAt: '2026-12-18',
    readingTimeMinutes: 8,
    imageUrl:
      'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=1200&q=80',
    imageAlt: {
      en: 'Trail runner ascending a rocky mountain ridge',
      fr: 'Coureur de trail gravissant une crête montagneuse rocheuse',
    },
    imageCaption: {
      en: 'Illustrative alpine trail photography for demonstration purposes.',
      fr: 'Photographie alpine illustrative à titre de démonstration.',
    },
    sections: [
      {
        heading: {
          en: 'Training depth perception after dark',
          fr: 'Travailler la lecture du terrain de nuit',
        },
        paragraphs: [
          {
            en: 'Running technical singletrack with a headlamp narrows the visual field and magnifies hesitation. Dedicated night loops teach athletes to scan two to three meters ahead while keeping steps short and reactive.',
            fr: 'Courir sur des sentiers techniques à la frontale réduit le champ visuel. Des boucles nocturnes dédiées apprennent à lire le terrain deux à trois mètres devant soi avec des appuis courts et réactifs.',
          },
        ],
      },
      {
        heading: {
          en: 'Protecting the quads on steep descents',
          fr: 'Préserver les quadriceps en descente raide',
        },
        paragraphs: [
          {
            en: 'Eccentric strength work combined with progressive downhill blocks helps delay muscular breakdown during long alpine events.',
            fr: 'Le travail excentrique associé à des blocs progressifs en descente retarde la dégradation musculaire sur les longs ultras alpins.',
          },
        ],
      },
    ],
  },
  {
    id: 'art-04',
    slug: 'garmin-coros-gps-metrics-guide',
    category: 'technology',
    popular: true,
    isDemo: true,
    title: {
      en: 'GPS Accuracy in Urban Canyons: Comparing Next-Gen Dual-Band Wearables',
      fr: 'Précision GPS en ville : comprendre les montres double fréquence nouvelle génération',
    },
    excerpt: {
      en: 'A practical demonstration overview of pacing lag, elevation calibration, and battery modes used by road and trail athletes.',
      fr: 'Un aperçu de démonstration sur la latence d’allure, la calibration altimétrique et l’autonomie des montres Garmin et Coros.',
    },
    author: 'Hannah Okafor',
    authorRole: {
      en: 'Sports Tech Analyst (Demo)',
      fr: 'Analyste technologie sport (Démo)',
    },
    publishedAt: '2026-12-16',
    readingTimeMinutes: 5,
    imageUrl:
      'https://images.unsplash.com/photo-1571008887538-b36bb32f4571?auto=format&fit=crop&w=1200&q=80',
    imageAlt: {
      en: 'Runner checking a GPS sports watch during a city session',
      fr: 'Coureur consultant sa montre GPS lors d’une séance urbaine',
    },
    imageCaption: {
      en: 'Demo illustration of wearable sports tracking during an outdoor run.',
      fr: 'Illustration démo d’un suivi GPS en extérieur.',
    },
    sections: [
      {
        heading: {
          en: 'Why multi-band GNSS changes city marathons',
          fr: 'Pourquoi le GNSS double fréquence transforme les marathons urbains',
        },
        paragraphs: [
          {
            en: 'Reflected satellite signals between tall glass buildings used to distort instant pace readouts by up to 20 seconds per kilometer. Dual-frequency chipsets substantially reduce those spikes during race morning.',
            fr: 'Les réflexions du signal entre les immeubles faussaient autrefois l’allure instantanée. Les puces double fréquence réduisent nettement ces écarts le jour de course.',
          },
        ],
      },
      {
        heading: {
          en: 'Balancing battery life and track fidelity',
          fr: 'Équilibrer autonomie et précision de trace',
        },
        paragraphs: [
          {
            en: 'For road races under five hours, maximum accuracy mode is an easy choice. Ultra-trail athletes must plan smart power profiles well before reaching the starting line.',
            fr: 'Sur marathon, le mode précision maximale s’impose aisément. En ultra-trail, un profil énergétique bien réglé reste essentiel avant le départ.',
          },
        ],
      },
    ],
  },
  {
    id: 'art-05',
    slug: 'threshold-blocks-for-half-marathon',
    category: 'training',
    isDemo: true,
    title: {
      en: 'Double Threshold Simplified: Adapting Elite Sessions to a 6-Hour Training Week',
      fr: 'Le double seuil simplifié : adapter l’approche élite à 6 heures d’entraînement par semaine',
    },
    excerpt: {
      en: 'Balancing cruise intervals, easy aerobic volume, and recovery sleep without burning out mid-block.',
      fr: 'Équilibrer les intervalles au seuil, le volume aérobie facile et le sommeil de récupération sans surmenage.',
    },
    author: 'Kenji Watanabe',
    authorRole: {
      en: 'Performance Coach Columnist (Demo)',
      fr: 'Chroniqueur entraînement (Démo)',
    },
    publishedAt: '2026-12-14',
    readingTimeMinutes: 6,
    imageUrl:
      'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=80',
    imageAlt: {
      en: 'Athletes running along a red athletics track',
      fr: 'Athlètes courant sur une piste d’athlétisme rouge',
    },
    imageCaption: {
      en: 'Track interval pacing illustrated for Phase 02 demo content.',
      fr: 'Illustration de séance sur piste pour le contenu démo Phase 02.',
    },
    sections: [
      {
        heading: {
          en: 'Controlled effort beats hero workouts',
          fr: 'La maîtrise prime sur les séances héroïques',
        },
        paragraphs: [
          {
            en: 'The core principle behind controlled threshold training is repeatability. Finishing an interval session feeling like you could complete one more rep keeps fatigue manageable across an entire twelve-week build.',
            fr: 'Le principe fondamental du travail au seuil contrôlé est la répétabilité. Terminer une séance avec la sensation de pouvoir ajouter une répétition préserve la récupération sur douze semaines.',
          },
        ],
      },
    ],
  },
  {
    id: 'art-06',
    slug: 'high-carb-fueling-protocol-marathon',
    category: 'nutrition',
    isDemo: true,
    title: {
      en: '90 Grams per Hour: Training the Gut Before Race Morning',
      fr: '90 grammes par heure : entraîner son système digestif avant le jour de course',
    },
    excerpt: {
      en: 'Why hydrogel timing, sodium balance, and practice long runs matter more than any last-minute gel choice.',
      fr: 'Pourquoi le timing des glucides, l’équilibre sodique et la répétition sur sortie longue font toute la différence.',
    },
    author: 'Sofia Morales',
    authorRole: {
      en: 'Sports Nutrition Contributor (Demo)',
      fr: 'Contributrice nutrition (Démo)',
    },
    publishedAt: '2026-12-11',
    readingTimeMinutes: 5,
    imageUrl:
      'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1200&q=80',
    imageAlt: {
      en: 'Balanced endurance nutrition meal bowl on a table',
      fr: 'Bol alimentaire équilibré dédié à la nutrition d’endurance',
    },
    imageCaption: {
      en: 'Illustrative endurance nutrition layout (demo content).',
      fr: 'Illustration de nutrition d’endurance (contenu démo).',
    },
    sections: [
      {
        heading: {
          en: 'Practice makes digestion reliable',
          fr: 'La répétition sécurise la tolérance digestive',
        },
        paragraphs: [
          {
            en: 'Just like tendons adapt to mileage, intestinal glucose transporters adapt to regular race-pace fueling. Rehearsing your exact bottle and gel schedule during key build workouts avoids race-day surprises.',
            fr: 'Tout comme les tendons s’adaptent au kilométrage, l’intestin s’adapte à l’apport glucidique régulier à allure course. Tester son plan exact à l’entraînement évite les mauvaises surprises.',
          },
        ],
      },
    ],
  },
  {
    id: 'art-07',
    slug: 'european-cross-country-tactics-demo',
    category: 'news',
    isDemo: true,
    title: {
      en: 'Mud, Rhythm and Surge Timing: Tactical Notes from the Winter Cross Season',
      fr: 'Boue, rythme et relances : notes tactiques de la saison hivernale de cross-country',
    },
    excerpt: {
      en: 'Illustrative coverage on how spike length, cornering efficiency, and early positioning decide championship loops.',
      fr: 'Couverture illustrative sur le choix des pointes, l’efficacité en virage et le placement dès les premiers tours.',
    },
    author: 'David Brennan',
    authorRole: {
      en: 'International Athletics Desk (Demo)',
      fr: 'Rédaction athlétisme (Démo)',
    },
    publishedAt: '2026-12-08',
    readingTimeMinutes: 4,
    imageUrl:
      'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1200&q=80',
    imageAlt: {
      en: 'Competitive runners racing side by side on a course',
      fr: 'Coureurs en compétition au coude à coude sur un parcours',
    },
    sections: [
      {
        heading: {
          en: 'Strength carried into the spring road season',
          fr: 'Une force utile pour la saison route printanière',
        },
        paragraphs: [
          {
            en: 'Cross-country rewards athletes who embrace uneven rhythm changes. Many marathoners keep winter grass loops in their calendar to sharpen hip stability and mental resilience.',
            fr: 'Le cross-country récompense la maîtrise des changements de rythme. De nombreux marathoniens conservent ces boucles hivernales pour renforcer leur stabilité et leur mental.',
          },
        ],
      },
    ],
  },
  {
    id: 'art-08',
    slug: 'recovery-sleep-hrv-tracking-guide',
    category: 'technology',
    isDemo: true,
    title: {
      en: 'Reading HRV Without Obsessing: A Calm Guide to Recovery Metrics',
      fr: 'Lire sa VFC sans obsession : guide pragmatique des indicateurs de récupération',
    },
    excerpt: {
      en: 'How rolling seven-day baselines help runners adjust intensity instead of reacting to a single noisy morning reading.',
      fr: 'Comment la moyenne glissante sur sept jours aide à ajuster l’intensité sans réagir à une donnée isolée.',
    },
    author: 'Hannah Okafor',
    publishedAt: '2026-12-05',
    readingTimeMinutes: 5,
    imageUrl:
      'https://images.unsplash.com/photo-1530143311094-34d807799e8f?auto=format&fit=crop&w=1200&q=80',
    imageAlt: {
      en: 'Runner stretching outdoors in soft morning light',
      fr: 'Coureur s’étirant en extérieur dans la lumière matinale',
    },
    sections: [
      {
        heading: {
          en: 'Look for trends, never single numbers',
          fr: 'Suivre les tendances, jamais un chiffre isolé',
        },
        paragraphs: [
          {
            en: 'Heart-rate variability fluctuates with travel, hydration, late meals, and work stress. Pairing weekly trends with morning perceived freshness leads to far smarter coaching decisions.',
            fr: 'La variabilité de fréquence cardiaque varie selon le sommeil, l’hydratation et le stress. Croiser la tendance hebdomadaire avec ses sensations reste la clé.',
          },
        ],
      },
    ],
  },
  {
    id: 'art-09',
    slug: 'winter-layering-system-cold-runs',
    category: 'gear',
    isDemo: true,
    title: {
      en: 'The Three-Layer Rule for Sub-Zero Tempo Runs',
      fr: 'La règle des trois couches pour les séances rapides par grand froid',
    },
    excerpt: {
      en: 'Moisture-wicking merino blends, wind-blocking shells, and breathable gloves that prevent mid-run chills.',
      fr: 'Mérinos respirants, vestes coupe-vent et gants techniques pour éviter le refroidissement en plein effort.',
    },
    author: 'Marcus Lindholm',
    publishedAt: '2026-12-02',
    readingTimeMinutes: 4,
    imageUrl:
      'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=1200&q=80',
    imageAlt: {
      en: 'Solitary runner moving along a crisp morning road',
      fr: 'Coureur solitaire sur une route fraîche au lever du jour',
    },
    sections: [
      {
        heading: {
          en: 'Dress for kilometer three, not the doorstep',
          fr: 'S’habiller pour le 3e kilomètre, pas pour le pas de la porte',
        },
        paragraphs: [
          {
            en: 'Feeling slightly cool during the opening five minutes means you are unlikely to overheat once tempo effort ramps up. Overdressing traps sweat and accelerates chill during cooldown.',
            fr: 'Avoir légèrement frais les cinq premières minutes évite de surchauffer une fois l’allure installée.',
          },
        ],
      },
    ],
  },
];

export const DEMO_ARTICLES: Article[] = RAW_DEMO_ARTICLES.map((article) => ({
  ...article,
  status: 'demo' as const,
  originalLanguage: 'en' as const,
  sourceId: 'pace-demo',
  sourceName: 'PACE Demo Desk',
}));

export const DEMO_EVENTS: MarathonEvent[] = [
  {
    id: 'evt-01',
    slug: 'paris-spring-marathon-demo',
    name: 'Paris Spring Marathon (Demo)',
    city: { en: 'Paris', fr: 'Paris' },
    country: { en: 'France', fr: 'France' },
    countryCode: 'FR',
    date: '2027-04-11',
    monthKey: '2027-04',
    monthLabel: { en: 'APR 2027', fr: 'AVR 2027' },
    distance: { en: '42.195 km', fr: '42,195 km' },
    distanceCategory: 'marathon',
    discipline: 'road',
    raceType: { en: 'Road Marathon', fr: 'Marathon sur route' },
    elevation: '+160 m',
    series: { en: 'Road Major · Demo', fr: 'Majeur Route · Démo' },
    status: 'open',
    description: {
      en: 'Illustrative city-center marathon looping past grand boulevards, riverbanks, and forested park stretches. All dates and entry statuses are sample demo data.',
      fr: 'Marathon urbain illustratif reliant grands boulevards, quais et allées boisées. Toutes les dates et statuts sont des données de démonstration.',
    },
    officialWebsiteNote: {
      en: 'Official website & registration links are intentionally omitted for demo entries.',
      fr: 'Les liens officiels et d’inscription sont volontairement omis pour cette fiche de démonstration.',
    },
    imageUrl:
      'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80',
    imageAlt: {
      en: 'Parisian boulevard at dawn along a marathon route',
      fr: 'Boulevard parisien à l’aube sur un parcours de marathon',
    },
    isDemo: true,
  },
  {
    id: 'evt-02',
    slug: 'mont-blanc-alpine-100k-demo',
    name: 'Mont-Blanc Alpine 100K (Demo)',
    city: { en: 'Chamonix', fr: 'Chamonix' },
    country: { en: 'France', fr: 'France' },
    countryCode: 'FR',
    date: '2027-08-27',
    monthKey: '2027-08',
    monthLabel: { en: 'AUG 2027', fr: 'AOÛ 2027' },
    distance: { en: '101 km', fr: '101 km' },
    distanceCategory: 'ultra',
    discipline: 'ultra',
    raceType: { en: 'Alpine Ultra-Trail', fr: 'Ultra-Trail Alpin' },
    elevation: '+6,100 m',
    series: { en: 'Ultra-Trail · Demo', fr: 'Ultra-Trail · Démo' },
    status: 'lottery',
    description: {
      en: 'Sample high-mountain loop featuring exposed ridges, steep technical descents, and overnight valley aid stations.',
      fr: 'Boucle de démonstration en haute montagne mêlant crêtes exposées, descentes techniques et ravitaillements nocturnes.',
    },
    officialWebsiteNote: {
      en: 'Demo entry only — no verified registration link connected.',
      fr: 'Fiche de démonstration uniquement — aucun lien d’inscription vérifié connecté.',
    },
    imageUrl:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
    imageAlt: {
      en: 'Dramatic alpine mountain peaks under morning light',
      fr: 'Sommets alpins sous la lumière matinale',
    },
    isDemo: true,
  },
  {
    id: 'evt-03',
    slug: 'berlin-fast-course-42k-demo',
    name: 'Berlin Fast Course 42K (Demo)',
    city: { en: 'Berlin', fr: 'Berlin' },
    country: { en: 'Germany', fr: 'Allemagne' },
    countryCode: 'DE',
    date: '2027-09-26',
    monthKey: '2027-09',
    monthLabel: { en: 'SEP 2027', fr: 'SEP 2027' },
    distance: { en: '42.195 km', fr: '42,195 km' },
    distanceCategory: 'marathon',
    discipline: 'road',
    raceType: { en: 'Flat Road Marathon', fr: 'Marathon rapide plat' },
    elevation: '+45 m',
    series: { en: 'Flat Road · Demo', fr: 'Route Rapide · Démo' },
    status: 'upcoming',
    description: {
      en: 'Wide avenues, gentle turns, and predictable autumn temperatures make this illustrative demo event ideal for pacing analyses.',
      fr: 'De larges avenues et un profil très plat font de cet événement de démonstration un terrain idéal pour l’analyse d’allure.',
    },
    officialWebsiteNote: {
      en: 'Demo entry only — dates and availability are illustrative.',
      fr: 'Fiche de démonstration — les dates et disponibilités sont illustratives.',
    },
    imageUrl:
      'https://images.unsplash.com/photo-1528642474498-1af0c17fd8c3?auto=format&fit=crop&w=1200&q=80',
    imageAlt: {
      en: 'Pack of runners speeding down a wide city avenue',
      fr: 'Peloton de coureurs lancé sur une large avenue urbaine',
    },
    isDemo: true,
  },
  {
    id: 'evt-04',
    slug: 'kyoto-autumn-half-demo',
    name: 'Kyoto Autumn Half (Demo)',
    city: { en: 'Kyoto', fr: 'Kyoto' },
    country: { en: 'Japan', fr: 'Japon' },
    countryCode: 'JP',
    date: '2027-11-14',
    monthKey: '2027-11',
    monthLabel: { en: 'NOV 2027', fr: 'NOV 2027' },
    distance: { en: '21.1 km', fr: '21,1 km' },
    distanceCategory: 'half',
    discipline: 'road',
    raceType: { en: 'Half-Marathon', fr: 'Semi-Marathon' },
    elevation: '+110 m',
    series: { en: 'Half-Marathon · Demo', fr: 'Semi-Marathon · Démo' },
    status: 'open',
    description: {
      en: 'A scenic demonstration half-marathon running alongside calm rivers and autumn foliage.',
      fr: 'Un semi-marathon de démonstration longeant les rivières et les érables d’automne.',
    },
    officialWebsiteNote: {
      en: 'Demo entry only — no live registration URL is attached.',
      fr: 'Fiche de démonstration — aucun lien d’inscription réel attaché.',
    },
    imageUrl:
      'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=1200&q=80',
    imageAlt: {
      en: 'Solitary runner training on a scenic tree-lined road',
      fr: 'Coureur solitaire s’entraînant sur une route bordée d’arbres',
    },
    isDemo: true,
  },
  {
    id: 'evt-05',
    slug: 'barcelona-harbor-10k-demo',
    name: 'Barcelona Harbor 10K (Demo)',
    city: { en: 'Barcelona', fr: 'Barcelone' },
    country: { en: 'Spain', fr: 'Espagne' },
    countryCode: 'ES',
    date: '2027-02-21',
    monthKey: '2027-02',
    monthLabel: { en: 'FEB 2027', fr: 'FÉV 2027' },
    distance: { en: '10 km', fr: '10 km' },
    distanceCategory: '10k',
    discipline: 'road',
    raceType: { en: 'Road 10K', fr: '10 km sur route' },
    elevation: '+20 m',
    series: { en: 'Winter Speed · Demo', fr: 'Vitesse Hiver · Démo' },
    status: 'open',
    description: {
      en: 'Fast waterfront 10K sample course designed for early-season speed checks.',
      fr: 'Parcours de démonstration rapide en bord de mer idéal pour un test de début de saison.',
    },
    officialWebsiteNote: {
      en: 'Demo entry only — not connected to any official race platform.',
      fr: 'Fiche de démonstration — non reliée à une plateforme officielle.',
    },
    imageUrl:
      'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1200&q=80',
    imageAlt: {
      en: 'Competitive runners racing a fast coastal road course',
      fr: 'Coureurs lancés sur un parcours côtier rapide',
    },
    isDemo: true,
  },
];

export const DEMO_PRODUCTS: GearProduct[] = [
  {
    id: 'prd-01',
    slug: 'aero-carbon-pro-demo',
    name: 'Aero Carbon Pro (Demo)',
    brand: 'Pace Lab Concept',
    category: 'shoes',
    imageUrl:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80',
    imageAlt: {
      en: 'Performance carbon-plated running shoe demo concept',
      fr: 'Concept démo de chaussure de course à plaque carbone',
    },
    description: {
      en: 'An illustrative marathon racing shoe featuring a dual-density supercritical midsole and engineered mesh upper.',
      fr: 'Modèle illustratif de chaussure de compétition marathon avec mousse supercritique double densité et tige en mesh.',
    },
    releaseInfo: {
      en: 'Demo Concept · 2027 Preview',
      fr: 'Concept démo · Aperçu 2027',
    },
    priceIndicator: '€250 (Demo)',
    specs: [
      { label: { en: 'Weight', fr: 'Poids' }, value: { en: '198 g (EU 42)', fr: '198 g (42 EU)' } },
      { label: { en: 'Drop', fr: 'Drop' }, value: { en: '8 mm', fr: '8 mm' } },
      { label: { en: 'Plate', fr: 'Plaque' }, value: { en: 'Full-length carbon', fr: 'Carbone intégrale' } },
      { label: { en: 'Use', fr: 'Usage' }, value: { en: 'Road race / Tempo', fr: 'Compétition route / Tempo' } },
    ],
    isDemo: true,
    officialNote: {
      en: 'Demonstration product entry — no verified retail release or manufacturer link attached.',
      fr: 'Produit de démonstration — aucune sortie commerciale vérifiée ni lien fabricant.',
    },
  },
  {
    id: 'prd-02',
    slug: 'dual-band-summit-watch-demo',
    name: 'Apex Dual-Band GPS (Demo)',
    brand: 'ChronoRun Concept',
    category: 'watches',
    imageUrl:
      'https://images.unsplash.com/photo-1571008887538-b36bb32f4571?auto=format&fit=crop&w=1200&q=80',
    imageAlt: {
      en: 'Outdoor runner viewing a sports GPS watch',
      fr: 'Coureur consultant une montre GPS outdoor',
    },
    description: {
      en: 'Sample endurance GPS watch concept built for multi-day alpine ultras and precise urban marathon pacing.',
      fr: 'Concept de montre GPS d’endurance pensé pour les ultras alpins et le pacing précis sur marathon urbain.',
    },
    releaseInfo: {
      en: 'Demo Concept · Sports Tech',
      fr: 'Concept démo · Tech sport',
    },
    priceIndicator: '€449 (Demo)',
    specs: [
      { label: { en: 'GNSS', fr: 'GNSS' }, value: { en: 'Dual-Frequency Multi-Band', fr: 'Double fréquence multi-bande' } },
      { label: { en: 'Battery', fr: 'Autonomie' }, value: { en: 'Up to 60 h GPS', fr: 'Jusqu’à 60 h GPS' } },
      { label: { en: 'Weight', fr: 'Poids' }, value: { en: '48 g', fr: '48 g' } },
      { label: { en: 'Water Rating', fr: 'Étanchéité' }, value: { en: '5 ATM', fr: '5 ATM' } },
    ],
    isDemo: true,
    officialNote: {
      en: 'Illustrative demo hardware specification — not an official Garmin or Coros product sheet.',
      fr: 'Fiche matérielle illustrative — ne représente pas un produit officiel Garmin ou Coros.',
    },
  },
  {
    id: 'prd-03',
    slug: 'ultralight-split-singlet-demo',
    name: 'Strider Aero Singlet (Demo)',
    brand: 'Nordic Track Club',
    category: 'apparel',
    imageUrl:
      'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=1200&q=80',
    imageAlt: {
      en: 'Runner wearing breathable race apparel',
      fr: 'Coureur portant une tenue de course respirante',
    },
    description: {
      en: 'Bonded-seam racing singlet designed for humid summer road races and marathon builds.',
      fr: 'Débardeur de compétition à coutures thermocollées pensé pour les courses estivales et marathons.',
    },
    releaseInfo: {
      en: 'Demo Apparel · SS27',
      fr: 'Textile démo · SS27',
    },
    priceIndicator: '€75 (Demo)',
    specs: [
      { label: { en: 'Fabric', fr: 'Tissu' }, value: { en: 'Recycled micro-mesh', fr: 'Micro-mesh recyclé' } },
      { label: { en: 'Weight', fr: 'Poids' }, value: { en: '68 g', fr: '68 g' } },
      { label: { en: 'Fit', fr: 'Coupe' }, value: { en: 'Athletic slim', fr: 'Ajustée athlétique' } },
    ],
    isDemo: true,
    officialNote: {
      en: 'Sample apparel record for Phase 02 catalog demonstration.',
      fr: 'Fiche textile fictive pour la démonstration du catalogue Phase 02.',
    },
  },
  {
    id: 'prd-04',
    slug: 'open-ear-tempo-audio-demo',
    name: 'OpenAir Tempo Headphones (Demo)',
    brand: 'PulseAudio Concept',
    category: 'headphones',
    imageUrl:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80',
    imageAlt: {
      en: 'Lightweight running headphones studio demo photo',
      fr: 'Photo de démonstration de casque de sport léger',
    },
    description: {
      en: 'Concept bone-conduction headset prioritizing traffic awareness during early-morning city runs.',
      fr: 'Concept de casque à conduction osseuse privilégiant la perception de l’environnement urbain.',
    },
    releaseInfo: {
      en: 'Demo Audio · 2027',
      fr: 'Audio démo · 2027',
    },
    priceIndicator: '€159 (Demo)',
    specs: [
      { label: { en: 'Battery', fr: 'Autonomie' }, value: { en: '10 h playback', fr: '10 h d’écoute' } },
      { label: { en: 'Protection', fr: 'Protection' }, value: { en: 'IP67 sweatproof', fr: 'IP67 étanche sueur' } },
      { label: { en: 'Weight', fr: 'Poids' }, value: { en: '26 g', fr: '26 g' } },
    ],
    isDemo: true,
    officialNote: {
      en: 'Demo concept listing — no verified commercial URL linked.',
      fr: 'Fiche concept de démonstration — aucun lien commercial vérifié.',
    },
  },
  {
    id: 'prd-05',
    slug: 'alpine-vest-pack-12l-demo',
    name: 'RidgePack 12L Vest (Demo)',
    brand: 'Alpine Craft Concept',
    category: 'accessories',
    imageUrl:
      'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=1200&q=80',
    imageAlt: {
      en: 'Trail runner carrying a lightweight hydration vest on a ridge',
      fr: 'Coureur de trail équipé d’un gilet d’hydratation léger',
    },
    description: {
      en: 'Bounce-free mountain hydration vest engineered for two soft flasks, poles, and mandatory rain layers.',
      fr: 'Gilet d’hydratation stable conçu pour deux flasques souples, bâtons et veste imperméable obligatoire.',
    },
    releaseInfo: {
      en: 'Demo Equipment · Trail',
      fr: 'Équipement démo · Trail',
    },
    priceIndicator: '€145 (Demo)',
    specs: [
      { label: { en: 'Capacity', fr: 'Volume' }, value: { en: '12 L', fr: '12 L' } },
      { label: { en: 'Flasks', fr: 'Flasques' }, value: { en: '2 × 500 ml compatible', fr: 'Compatible 2 × 500 ml' } },
      { label: { en: 'Weight', fr: 'Poids' }, value: { en: '185 g', fr: '185 g' } },
    ],
    isDemo: true,
    officialNote: {
      en: 'Placeholder gear entry created for frontend catalog preview.',
      fr: 'Fiche équipement fictive créée pour l’aperçu du catalogue frontend.',
    },
  },
  {
    id: 'prd-07',
    slug: 'summit-grip-trail-concept-demo',
    name: 'Summit Grip Trail (Demo)',
    brand: 'Pace Lab Concept',
    category: 'trail_shoes',
    imageUrl:
      'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=1200&q=80',
    imageAlt: {
      en: 'Trail running shoe concept on rocky alpine terrain',
      fr: 'Concept démo de chaussure de trail sur sentier alpin',
    },
    description: {
      en: 'Illustrative technical trail shoe concept with rock-plate protection and multi-directional outsole lugs.',
      fr: 'Concept illustratif de chaussure de trail technique avec pare-pierres et crampons multidirectionnels.',
    },
    releaseInfo: {
      en: 'Demo Concept · Trail Footwear',
      fr: 'Concept démo · Trail',
    },
    priceIndicator: '€175 (Demo)',
    specs: [
      { label: { en: 'Weight', fr: 'Poids' }, value: { en: '285 g (EU 42)', fr: '285 g (42 EU)' } },
      { label: { en: 'Drop', fr: 'Drop' }, value: { en: '6 mm', fr: '6 mm' } },
      { label: { en: 'Lugs', fr: 'Crampons' }, value: { en: '4.5 mm', fr: '4,5 mm' } },
    ],
    pros: [
      { en: 'Concept entry demonstrating trail spec layout', fr: 'Fiche exemple illustrant l’affichage technique trail' },
    ],
    cons: [
      { en: 'Illustrative data — not a real tested shoe', fr: 'Données illustratives — modèle non testé réellement' },
    ],
    isDemo: true,
    officialNote: {
      en: 'Demonstration trail shoe entry — no verified manufacturer specifications or retail link.',
      fr: 'Fiche trail de démonstration — aucune caractéristique constructeur ni lien marchand vérifié.',
    },
  },
  {
    id: 'prd-08',
    slug: 'compression-recovery-boots-demo',
    name: 'PulseRecover Boots (Demo)',
    brand: 'Nordic Track Club',
    category: 'recovery',
    imageUrl:
      'https://images.unsplash.com/photo-1530143311094-34d807799e8f?auto=format&fit=crop&w=1200&q=80',
    imageAlt: {
      en: 'Athlete post-run recovery session outdoors',
      fr: 'Séance de récupération post-course',
    },
    description: {
      en: 'Sample recovery equipment entry created to showcase the Recovery category and specification table.',
      fr: 'Fiche d’équipement de récupération illustrative dédiée à la démonstration de la catégorie Récupération.',
    },
    releaseInfo: {
      en: 'Demo Concept · Recovery',
      fr: 'Concept démo · Récupération',
    },
    priceIndicator: 'TBD (Demo)',
    specs: [
      { label: { en: 'Category', fr: 'Catégorie' }, value: { en: 'Pneumatic recovery', fr: 'Récupération pneumatique' } },
      { label: { en: 'Power', fr: 'Alimentation' }, value: { en: 'Battery (Demo)', fr: 'Batterie (Démo)' } },
    ],
    pros: [
      { en: 'Demonstrates structured recovery gear specs', fr: 'Illustre l’organisation d’une fiche récupération' },
    ],
    cons: [
      { en: 'Placeholder entry — verify real products before launch', fr: 'Fiche d’attente — à remplacer par un produit réel vérifié' },
    ],
    isDemo: true,
    officialNote: {
      en: 'Demonstration recovery entry — no real pricing, medical claims, or manufacturer URL.',
      fr: 'Fiche récupération démo — aucun prix réel, allégation médicale ni lien fabricant.',
    },
  },
  {
    id: 'prd-06',
    slug: 'endurance-hydrogel-box-demo',
    name: 'HydroCarb 40 Gel Box (Demo)',
    brand: 'FuelLab Concept',
    category: 'nutrition',
    imageUrl:
      'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1200&q=80',
    imageAlt: {
      en: 'Endurance fueling nutrition demo imagery',
      fr: 'Visuel de démonstration nutrition endurance',
    },
    description: {
      en: 'Sample 40 g carbohydrate race gel box showcasing high-absorption marathon fueling ratios.',
      fr: 'Boîte de démonstration de gels 40 g illustrant un ratio glucidique adapté au marathon.',
    },
    releaseInfo: {
      en: 'Demo Nutrition · Pack of 12',
      fr: 'Nutrition démo · Boîte de 12',
    },
    priceIndicator: '€42 (Demo)',
    specs: [
      { label: { en: 'Carbs', fr: 'Glucides' }, value: { en: '40 g per sachet', fr: '40 g par sachet' } },
      { label: { en: 'Sodium', fr: 'Sodium' }, value: { en: '200 mg', fr: '200 mg' } },
      { label: { en: 'Format', fr: 'Format' }, value: { en: '12 × 60 ml', fr: '12 × 60 ml' } },
    ],
    isDemo: true,
    officialNote: {
      en: 'Demonstration nutrition product — not a verified supplement brand.',
      fr: 'Produit nutrition de démonstration — marque fictive.',
    },
  },
];

export const DEMO_CATEGORIES: CategoryInfo[] = [
  {
    slug: 'news',
    articleCount: 24,
    accentLabel: '01',
    imageUrl:
      'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=900&q=80',
    imageAlt: {
      en: 'International track and road racing news',
      fr: 'Actualités internationales de la course',
    },
  },
  {
    slug: 'marathons',
    articleCount: 18,
    accentLabel: '02',
    imageUrl:
      'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=900&q=80',
    imageAlt: {
      en: 'Marathon road runners pacing together',
      fr: 'Coureurs de marathon en groupe sur route',
    },
  },
  {
    slug: 'gear',
    articleCount: 31,
    accentLabel: '03',
    imageUrl:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
    imageAlt: {
      en: 'Running shoes and equipment testing',
      fr: 'Tests de chaussures et équipements',
    },
  },
  {
    slug: 'training',
    articleCount: 27,
    accentLabel: '04',
    imageUrl:
      'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=900&q=80',
    imageAlt: {
      en: 'Structured interval session on a running track',
      fr: 'Séance d’intervalles structurée sur piste',
    },
  },
  {
    slug: 'trail',
    articleCount: 19,
    accentLabel: '05',
    imageUrl:
      'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=900&q=80',
    imageAlt: {
      en: 'Mountain trail runner on an alpine ridge',
      fr: 'Coureur de trail sur une crête alpine',
    },
  },
  {
    slug: 'nutrition',
    articleCount: 14,
    accentLabel: '06',
    imageUrl:
      'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=900&q=80',
    imageAlt: {
      en: 'Endurance nutrition and recovery meals',
      fr: 'Nutrition d’endurance et repas de récupération',
    },
  },
  {
    slug: 'technology',
    articleCount: 16,
    accentLabel: '07',
    imageUrl:
      'https://images.unsplash.com/photo-1571008887538-b36bb32f4571?auto=format&fit=crop&w=900&q=80',
    imageAlt: {
      en: 'Running wearables and GPS technology',
      fr: 'Montres GPS et technologie running',
    },
  },
];

export function resolveCategorySlug(rawSlug?: string): CategorySlug | null {
  if (!rawSlug) return null;
  const normalized = rawSlug.toLowerCase();
  const aliasMap: Record<string, CategorySlug> = {
    news: 'news',
    'running-news': 'news',
    marathon: 'marathons',
    marathons: 'marathons',
    gear: 'gear',
    'running-gear': 'gear',
    training: 'training',
    trail: 'trail',
    'trail-running': 'trail',
    nutrition: 'nutrition',
    technology: 'technology',
    tech: 'technology',
  };
  return aliasMap[normalized] ?? null;
}
