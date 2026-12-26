import type { LocalizedText } from '@/types';

export type InstitutionalSlug =
  | 'about'
  | 'contact'
  | 'editorial-policy'
  | 'privacy'
  | 'terms'
  | 'copyright'
  | 'corrections'
  | 'affiliate-disclosure';

export interface InstitutionalSection {
  heading: LocalizedText;
  paragraphs: LocalizedText[];
}

export interface InstitutionalPageData {
  slug: InstitutionalSlug;
  path: string;
  eyebrow: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  notice?: LocalizedText;
  sections: InstitutionalSection[];
}

export const INSTITUTIONAL_PAGES: InstitutionalPageData[] = [
  {
    slug: 'about',
    path: '/about',
    eyebrow: { en: 'MAGAZINE', fr: 'LE MAGAZINE' },
    title: { en: 'About Pace Magazine', fr: 'À propos de Pace Magazine' },
    subtitle: {
      en: 'THE WORLD OF RUNNING. ONE DESTINATION.',
      fr: 'LE MONDE DE LA COURSE. UNE DESTINATION.',
    },
    description: {
      en: 'Learn about Pace Magazine, our mission, and our international running coverage.',
      fr: 'Découvrez Pace Magazine, notre mission et notre couverture internationale du running.',
    },
    sections: [
      {
        heading: { en: 'Our Mission', fr: 'Notre mission' },
        paragraphs: [
          {
            en: 'Pace Magazine is an independent digital running media project dedicated to covering road racing, marathons, half-marathons, trail running, ultra-trail, footwear, GPS technology, training science, nutrition, and recovery.',
            fr: 'Pace Magazine est un projet de média digital indépendant dédié à la course sur route, au marathon, au semi-marathon, au trail, à l’ultra-trail, aux chaussures, aux montres GPS, à l’entraînement, à la nutrition et à la récupération.',
          },
        ],
      },
      {
        heading: { en: 'Who We Write For', fr: 'À qui nous nous adressons' },
        paragraphs: [
          {
            en: 'Whether you are preparing for your first 10K or structuring a high-volume alpine ultra build, our goal is to offer clear, grounded, bilingual (English and French) editorial coverage without hype or clutter.',
            fr: 'Que vous prépariez votre premier 10 km ou un ultra-trail alpin, notre objectif est de proposer une information claire, exigeante et bilingue (anglais et français).',
          },
        ],
      },
      {
        heading: { en: 'Current Project Stage', fr: 'État actuel du projet' },
        paragraphs: [
          {
            en: 'Publisher identity: [PUBLISHER LEGAL IDENTITY TO BE CONFIGURED]. Demo articles, events, and gear records remain explicitly labeled as demonstration content until replaced by verified editorial entries.',
            fr: 'Identité de l’éditeur : [IDENTITÉ JURIDIQUE À CONFIGURER]. Les articles, événements et produits de démonstration restent clairement signalés tant qu’ils ne sont pas remplacés par des fiches vérifiées.',
          },
        ],
      },
    ],
  },
  {
    slug: 'contact',
    path: '/contact',
    eyebrow: { en: 'GET IN TOUCH', fr: 'CONTACT' },
    title: { en: 'Contact Pace Magazine', fr: 'Contacter Pace Magazine' },
    subtitle: {
      en: 'Editorial inquiries, source attribution notices, and correction requests.',
      fr: 'Questions éditoriales, attribution de sources et signalements de corrections.',
    },
    description: {
      en: 'How to contact Pace Magazine for editorial inquiries, corrections, and copyright requests.',
      fr: 'Comment contacter Pace Magazine pour toute demande éditoriale, correction ou question de droits.',
    },
    notice: {
      en: 'No backend contact form is enabled in this static release. Contact coordinates below are explicit placeholders pending launch configuration.',
      fr: 'Aucun formulaire serveur n’est actif dans cette version statique. Les coordonnées ci-dessous sont des emplacements réservés à configurer avant le lancement.',
    },
    sections: [
      {
        heading: { en: 'Editorial & Corrections Email', fr: 'Email éditorial & corrections' },
        paragraphs: [
          {
            en: 'Email: [CONTACT EMAIL TO BE CONFIGURED]',
            fr: 'Email : [ADRESSE EMAIL DE CONTACT À CONFIGURER]',
          },
        ],
      },
      {
        heading: { en: 'Mailing Address', fr: 'Adresse postale' },
        paragraphs: [
          {
            en: 'Address: [BUSINESS ADDRESS TO BE CONFIGURED IF APPLICABLE]',
            fr: 'Adresse : [ADRESSE PROFESSIONNELLE À CONFIGURER SI APPLICABLE]',
          },
        ],
      },
    ],
  },
  {
    slug: 'editorial-policy',
    path: '/editorial-policy',
    eyebrow: { en: 'STANDARDS', fr: 'EXIGENCE ÉDITORIALE' },
    title: { en: 'Editorial Policy', fr: 'Charte éditoriale' },
    subtitle: {
      en: 'How we select, verify, label, and publish running coverage.',
      fr: 'Comment nous sélectionnons, vérifions, identifions et publions nos contenus.',
    },
    description: {
      en: 'Editorial standards, human RSS moderation, and clear labeling between verified and demo content.',
      fr: 'Standards éditoriaux, modération humaine RSS et distinction entre contenu vérifié et contenu démo.',
    },
    sections: [
      {
        heading: { en: 'Mandatory Human Review', fr: 'Validation humaine obligatoire' },
        paragraphs: [
          {
            en: 'Automated RSS collection only populates an internal moderation queue (`pending_review`). No external article is ever published automatically to Pace Magazine. Every published item must be explicitly reviewed and approved before appearing on the site.',
            fr: 'La collecte RSS automatique alimente uniquement une file interne de modération (`pending_review`). Aucun article externe n’est publié automatiquement : chaque contenu doit être relu et approuvé manuellement.',
          },
        ],
      },
      {
        heading: { en: 'Clear Content Status Labels', fr: 'Identification claire des statuts' },
        paragraphs: [
          {
            en: 'Stories carry visible labels: `Verified` for reviewed published entries, and `Demo` for illustrative placeholder content used to demonstrate layouts or upcoming sections.',
            fr: 'Les contenus affichent un badge explicite : `Vérifié` pour les articles approuvés, et `Démo` pour les contenus illustratifs.',
          },
        ],
      },
      {
        heading: { en: 'Editorial Independence', fr: 'Indépendance éditoriale' },
        paragraphs: [
          {
            en: 'Effective date: [EFFECTIVE DATE TO BE CONFIGURED]. We do not fabricate race results, official registration links, product specifications, or retail pricing.',
            fr: 'Date d’entrée en vigueur : [DATE À CONFIGURER]. Nous n’inventons ni résultats sportifs, ni liens d’inscription officiels, ni fiches techniques ou prix.',
          },
        ],
      },
    ],
  },
  {
    slug: 'privacy',
    path: '/privacy',
    eyebrow: { en: 'DATA & PRIVACY', fr: 'CONFIDENTIALITÉ' },
    title: { en: 'Privacy Policy', fr: 'Politique de confidentialité' },
    subtitle: {
      en: 'Transparent overview of what this static website actually stores in your browser.',
      fr: 'Transparence sur les données réellement stockées dans votre navigateur par ce site statique.',
    },
    description: {
      en: 'Privacy policy describing LocalStorage usage and absence of tracking cookies on Pace Magazine.',
      fr: 'Politique de confidentialité détaillant l’usage de LocalStorage et l’absence de cookies de suivi.',
    },
    notice: {
      en: 'This page is an informational technical summary and is not final legal advice. It must be legally reviewed before commercial launch. Effective date: [EFFECTIVE DATE TO BE CONFIGURED].',
      fr: 'Ce texte est une synthèse technique informative et ne constitue pas un avis juridique définitif. Une validation juridique est requise avant lancement commercial. Date d’effet : [DATE À CONFIGURER].',
    },
    sections: [
      {
        heading: { en: 'LocalStorage Used in Your Browser', fr: 'Stockage local (LocalStorage)' },
        paragraphs: [
          {
            en: 'Pace Magazine stores only functional preferences locally on your device: selected interface language (`pace_magazine_lang`), saved articles (`pace_magazine_bookmarks`), saved gear (`pace_magazine_product_bookmarks`), and saved events (`pace_magazine_event_bookmarks`). These values never leave your browser.',
            fr: 'Pace Magazine enregistre uniquement vos préférences fonctionnelles localement : langue (`pace_magazine_lang`), articles enregistrés (`pace_magazine_bookmarks`), équipements (`pace_magazine_product_bookmarks`) et événements suivis (`pace_magazine_event_bookmarks`). Ces données restent sur votre appareil.',
          },
        ],
      },
      {
        heading: { en: 'Service Worker Cache', fr: 'Cache du Service Worker' },
        paragraphs: [
          {
            en: 'In production builds, a lightweight Service Worker caches core static assets and the public published articles JSON file so the site loads reliably when offline. You can clear it at any time via your browser settings.',
            fr: 'En production, un Service Worker léger met en cache les ressources statiques et le fichier JSON public des articles publiés pour améliorer le fonctionnement hors ligne.',
          },
        ],
      },
      {
        heading: { en: 'Analytics & Third-Party Cookies', fr: 'Analytics et cookies tiers' },
        paragraphs: [
          {
            en: 'No analytics tracker, advertising script, or tracking cookie is currently installed in this application. External fonts (Google Fonts) and demonstration images (Unsplash) may transmit standard technical request data (such as IP address) to those providers when loaded.',
            fr: 'Aucun outil d’analytics, script publicitaire ni cookie de suivi n’est actuellement installé. Le chargement des polices (Google Fonts) et des images de démonstration (Unsplash) peut transmettre des données techniques standard à ces fournisseurs.',
          },
        ],
      },
    ],
  },
  {
    slug: 'terms',
    path: '/terms',
    eyebrow: { en: 'LEGAL', fr: 'CONDITIONS' },
    title: { en: 'Terms of Use', fr: 'Conditions d’utilisation' },
    subtitle: {
      en: 'Permitted use, editorial disclaimers, and external links.',
      fr: 'Utilisation autorisée, avertissements éditoriaux et liens externes.',
    },
    description: {
      en: 'General terms of use for browsing and referencing Pace Magazine.',
      fr: 'Conditions générales d’utilisation du site Pace Magazine.',
    },
    notice: {
      en: 'Draft informational terms pending final legal review prior to public launch. Effective date: [EFFECTIVE DATE TO BE CONFIGURED].',
      fr: 'Conditions provisoires à faire valider juridiquement avant lancement public. Date d’effet : [DATE À CONFIGURER].',
    },
    sections: [
      {
        heading: { en: 'Sports & Health Disclaimer', fr: 'Avertissement sport et santé' },
        paragraphs: [
          {
            en: 'Training, nutrition, and recovery content published for informational purposes does not replace personalized medical or coaching advice. Always consult a qualified professional before starting intense endurance training.',
            fr: 'Les contenus d’entraînement, nutrition et récupération sont fournis à titre informatif et ne remplacent pas un avis médical ou d’un entraîneur qualifié.',
          },
        ],
      },
      {
        heading: { en: 'External Links', fr: 'Liens externes' },
        paragraphs: [
          {
            en: 'Pace Magazine links to third-party running publications and original sources. We do not control and are not responsible for the content or privacy practices of external websites.',
            fr: 'Pace Magazine propose des liens vers des médias et sources tierces. Nous ne contrôlons pas le contenu ni les pratiques de confidentialité de ces sites externes.',
          },
        ],
      },
    ],
  },
  {
    slug: 'copyright',
    path: '/copyright',
    eyebrow: { en: 'RIGHTS', fr: 'DROITS & ATTRIBUTION' },
    title: { en: 'Copyright & Attribution', fr: 'Droits d’auteur & attribution' },
    subtitle: {
      en: 'Respecting original authors, publications, and photographers.',
      fr: 'Respect des auteurs, médias sources et photographes.',
    },
    description: {
      en: 'How Pace Magazine attributes external RSS sources and handles copyright requests.',
      fr: 'Politique d’attribution des sources RSS et procédure de retrait sur Pace Magazine.',
    },
    sections: [
      {
        heading: { en: 'RSS Attribution Standard', fr: 'Attribution des sources RSS' },
        paragraphs: [
          {
            en: 'When Pace Magazine displays a reviewed entry originating from a third-party RSS feed, we publish only a short excerpt, clearly name the original publication, preserve the original language, and provide a direct external link to the full original article.',
            fr: 'Lorsqu’un article vérifié provient d’un flux RSS tiers, nous affichons uniquement un court extrait, citons clairement le média source, conservons la langue d’origine et fournissons un lien direct vers l’article original.',
          },
        ],
      },
      {
        heading: { en: 'Photography & Removal Requests', fr: 'Photographies et demandes de retrait' },
        paragraphs: [
          {
            en: 'Third-party article images are left empty by default unless explicit usage permission is verified. To request attribution correction or content removal, contact: [CONTACT EMAIL TO BE CONFIGURED].',
            fr: 'Les images tierces ne sont pas importées par défaut sans autorisation vérifiée. Pour toute demande de rectification ou de retrait, contactez : [ADRESSE EMAIL DE CONTACT À CONFIGURER].',
          },
        ],
      },
    ],
  },
  {
    slug: 'corrections',
    path: '/corrections',
    eyebrow: { en: 'ACCOUNTABILITY', fr: 'FIABILITÉ' },
    title: { en: 'Corrections Policy', fr: 'Politique de corrections' },
    subtitle: {
      en: 'Transparent handling of factual errors and editorial updates.',
      fr: 'Traitement transparent des erreurs factuelles et mises à jour éditoriales.',
    },
    description: {
      en: 'How to report factual errors and how Pace Magazine documents corrections.',
      fr: 'Procédure de signalement d’erreurs et politique de correction de Pace Magazine.',
    },
    sections: [
      {
        heading: { en: 'Reporting an Error', fr: 'Signaler une erreur' },
        paragraphs: [
          {
            en: 'If you spot an inaccurate date, attribution, category, or summary, please notify us with the article URL and supporting source at: [CONTACT EMAIL TO BE CONFIGURED].',
            fr: 'Si vous repérez une erreur de date, d’attribution, de catégorie ou de résumé, signalez-la avec l’URL concernée à : [ADRESSE EMAIL DE CONTACT À CONFIGURER].',
          },
        ],
      },
      {
        heading: { en: 'Factual Correction vs. Update', fr: 'Correction factuelle vs mise à jour' },
        paragraphs: [
          {
            en: 'Verified factual errors are corrected promptly once confirmed against the primary source. Editorial updates that expand context without fixing an error are clearly distinguished.',
            fr: 'Les erreurs factuelles vérifiées sont corrigées rapidement après recoupement avec la source primaire, et distinguées des simples mises à jour de contexte.',
          },
        ],
      },
    ],
  },
  {
    slug: 'affiliate-disclosure',
    path: '/affiliate-disclosure',
    eyebrow: { en: 'TRANSPARENCY', fr: 'TRANSPARENCE' },
    title: { en: 'Affiliate Disclosure', fr: 'Déclaration d’affiliation' },
    subtitle: {
      en: 'Honest statement on commercial relationships and gear links.',
      fr: 'Transparence sur les relations commerciales et les liens équipement.',
    },
    description: {
      en: 'Disclosure confirming the current status of affiliate partnerships on Pace Magazine.',
      fr: 'Déclaration précisant l’état actuel des partenariats d’affiliation sur Pace Magazine.',
    },
    sections: [
      {
        heading: { en: 'Current Status', fr: 'Situation actuelle' },
        paragraphs: [
          {
            en: 'No commercial affiliate partnerships, sponsored placements, or commission-earning product links are currently active on Pace Magazine.',
            fr: 'Aucun partenariat d’affiliation commerciale, article sponsorisé ni lien produit rémunéré n’est actuellement actif sur Pace Magazine.',
          },
        ],
      },
      {
        heading: { en: 'Future Partnerships', fr: 'Partenariats futurs' },
        paragraphs: [
          {
            en: 'If affiliate relationships are introduced in the future, affected links and pages will be clearly disclosed in advance so readers always know when a link may generate a commission.',
            fr: 'Si des relations d’affiliation sont mises en place ultérieurement, les liens et pages concernés seront clairement signalés.',
          },
        ],
      },
    ],
  },
];

export const INSTITUTIONAL_BY_SLUG = new Map(
  INSTITUTIONAL_PAGES.map((page) => [page.slug, page]),
);
