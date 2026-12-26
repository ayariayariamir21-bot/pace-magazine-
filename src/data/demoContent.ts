import type {
  Article,
  CategoryInfo,
  CategorySlug,
  GearProduct,
  MarathonEvent,
} from '@/types';
import eventsJson from '@/data/events.json';
import productsJson from '@/data/products.json';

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

export const DEMO_EVENTS: MarathonEvent[] = eventsJson.events as MarathonEvent[];

export const DEMO_PRODUCTS: GearProduct[] = productsJson.products as GearProduct[];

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
