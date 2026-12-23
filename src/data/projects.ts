import type { LocalizedText } from '@/lib/i18n'
import { assetPath } from '@/lib/assetPath'

export type Discipline = 'Web' | 'Mobile' | 'SaaS' | 'API' | 'Branding' | 'Campaigns'

export interface ProjectKpi {
  value: number
  prefix?: string
  suffix?: string
  decimals?: number
  label: LocalizedText
  detail?: LocalizedText
  barPercent?: number
}

export interface Project {
  id: string
  slug: string
  title: string
  client: string
  year: string
  discipline: Discipline
  secondaryDisciplines?: Discipline[]
  tagline: LocalizedText
  summary: LocalizedText
  overview: LocalizedText
  challenge: LocalizedText
  approach: LocalizedText
  kpis: ProjectKpi[]
  deliverables: LocalizedText[]
  role: LocalizedText
  tools: string[]
  heroImage: string
  galleryImages: string[]
  liveUrl?: string
  featured: boolean
  featuredSpan?: 'wide' | 'half'
  order: number
}

// 40 standalone portfolio projects (100% WebP assets):
// Digital platforms (Web, Mobile, SaaS, API & Systems) first,
// followed by individual Brand Systems, Broadcast Identities & 360° Campaigns.
const rawProjects: Project[] = [
  // =========================================================================
  // 01–10: CORE DIGITAL PLATFORMS, PRODUCT UX & FLAGSHIP BRAND SYSTEMS
  // =========================================================================
  {
    id: 'bonjour-sante',
    slug: 'bonjour-sante',
    title: 'Bonjour-santé.ca',
    client: 'Tootelo Innovation Inc.',
    year: '2024–2026',
    discipline: 'Web',
    secondaryDisciplines: ['SaaS', 'API'],
    tagline: {
      en: 'Healthcare platform redesign & regulated AI triage (bonsAi)',
      fr: 'Refonte plateforme santé & triage IA réglementé (bonsAi)',
    },
    summary: {
      en: 'Mobile-first redesign of Québec’s leading healthcare platform and end-to-end UX/UI for bonsAi under Quebec Law 25.',
      fr: 'Refonte mobile-first de la plateforme santé phare du Québec et UX/UI complet de bonsAi sous conformité Loi 25.',
    },
    overview: {
      en: 'Redesigned patient journeys, built a scalable component system, and crafted bonsAi’s conversational triage with human-in-the-loop clinical checkpoints.',
      fr: 'Refonte des parcours patients, design system évolutif et conception conversationnelle de bonsAi avec points de contrôle cliniques humains.',
    },
    challenge: {
      en: 'Modernizing a legacy non-mobile platform under strict Quebec Law 25 privacy rules and sensitive clinical escalation paths.',
      fr: 'Moderniser un produit legacy non mobile sous conformité Loi 25 stricte et parcours cliniques sensibles.',
    },
    approach: {
      en: 'Diagnosed silent churn via Clarity & PostHog, encoded tokens into Claude Code skills, and prototyped directly in the real GitHub codebase.',
      fr: 'Diagnostic du churn via Clarity & PostHog, tokens encodés en skills Claude Code et prototypage direct dans le dépôt GitHub.',
    },
    kpis: [
      {
        value: 3.5,
        decimals: 1,
        suffix: 'M+',
        label: { en: 'Annual Québec users', fr: 'Utilisateurs / an au Québec' },
        detail: { en: 'bonjour-sante.ca platform', fr: 'Plateforme bonjour-sante.ca' },
        barPercent: 96,
      },
      {
        value: 1000,
        suffix: '+',
        label: { en: 'Partner clinics', fr: 'Cliniques partenaires' },
        detail: { en: '3,000+ physicians & specialists', fr: '3 000+ médecins & spécialistes' },
        barPercent: 92,
      },
      {
        value: 41,
        suffix: '%',
        label: { en: 'bonsAi triage redirection', fr: 'Orientation IA bonsAi' },
        detail: { en: 'Faster care via nurse/pharmacist', fr: 'Orientation rapide infirmière/pharmacien' },
        barPercent: 84,
      },
      {
        value: 60,
        prefix: '-',
        suffix: '%',
        label: { en: 'Dev time saved', fr: 'Temps de dev réduit' },
        detail: { en: 'Prototype-first in real GitHub repo', fr: 'Prototype-first dans le vrai GitHub' },
        barPercent: 88,
      },
    ],
    deliverables: [
      { en: 'Responsive Web Platform Redesign', fr: 'Refonte Web Responsive' },
      { en: 'bonsAi Conversational AI & Clinical Trees', fr: 'IA bonsAi & Arbres Cliniques' },
      { en: 'Tokenized Design System & Code Prototypes', fr: 'Design System & Prototypes Code' },
    ],
    role: { en: 'UX/UI Designer, Product & AI', fr: 'UX/UI Designer, Produit & IA' },
    tools: ['Figma', 'Claude Code', 'GitHub', 'Clarity', 'PostHog', 'Power BI'],
    heroImage: '/images/projects/bonjour-sante-hero.webp',
    galleryImages: [
      '/images/projects/bonjour-sante-1.webp',
      '/images/projects/bonjour-sante-2.webp',
    ],
    liveUrl: 'https://bonjour-sante.ca',
    featured: true,
    featuredSpan: 'wide',
    order: 1,
  },
  {
    id: 'bloop360',
    slug: 'bloop360',
    title: 'Bloop360',
    client: 'Bloop360 · HR SaaS',
    year: '2025–2026',
    discipline: 'SaaS',
    secondaryDisciplines: ['Web', 'Branding'],
    tagline: {
      en: '360° peer evaluation & multi-role HR analytics SaaS',
      fr: 'Plateforme SaaS RH d’évaluation 360° & analytics multirôles',
    },
    summary: {
      en: 'Calm, modular HR SaaS turning continuous 360° peer evaluations and role-based permissions into clear dashboards.',
      fr: 'Plateforme SaaS RH modulaire transformant les évaluations 360° continues et permissions multirôles en tableaux de bord limpides.',
    },
    overview: {
      en: 'Designed the product UI, longitudinal sentiment charts, anonymous peer-feedback flows, and visual brand language.',
      fr: 'Conception de l’interface produit, des courbes de climat d’équipe, des évaluations anonymes et de l’identité visuelle.',
    },
    challenge: {
      en: 'Keeping dense multi-role analytics effortless to scan so employees actually complete evaluations.',
      fr: 'Garder des analytiques multirôles denses simples à lire pour maximiser la participation des équipes.',
    },
    approach: {
      en: 'Modular dashboard cards, calm semantic color hierarchy, and reusable data-viz components built for rapid iteration.',
      fr: 'Cartes analytiques modulaires, hiérarchie chromatique posée et composants data-viz réutilisables.',
    },
    kpis: [
      {
        value: 360,
        suffix: '°',
        label: { en: 'Continuous peer feedback', fr: 'Rétroaction continue 360°' },
        detail: { en: 'Early burnout & RPS prevention', fr: 'Prévention précoce des RPS' },
        barPercent: 94,
      },
      {
        value: 27,
        prefix: 'Law ',
        label: { en: 'Québec compliance', fr: 'Conformité Loi 27' },
        detail: { en: 'CNESST psychosocial risk tracking', fr: 'Suivi risques psychosociaux CNESST' },
        barPercent: 100,
      },
      {
        value: 4,
        suffix: '+',
        label: { en: 'Role permission tiers', fr: 'Niveaux de rôles' },
        detail: { en: 'Microsoft Entra & Marketplace app', fr: 'Certifié Microsoft Entra & Marketplace' },
        barPercent: 86,
      },
      {
        value: 60,
        prefix: '-',
        suffix: '%',
        label: { en: 'UI delivery time', fr: 'Temps de livraison UI' },
        detail: { en: 'Tokenized SaaS system & code proto', fr: 'Design system & prototypes code' },
        barPercent: 88,
      },
    ],
    deliverables: [
      { en: 'Multi-Role HR Dashboards & Data Viz', fr: 'Dashboards RH Multirôles & Data Viz' },
      { en: '360° Peer & Anonymous Feedback Flows', fr: 'Parcours 360° & Feedback Anonyme' },
      { en: 'SaaS Component Library & Brand Identity', fr: 'Composants SaaS & Identité' },
    ],
    role: { en: 'Lead Product Designer (SaaS)', fr: 'Lead Product Designer (SaaS)' },
    tools: ['Figma', 'Design Tokens', 'Claude Code', 'GitHub'],
    heroImage: '/images/projects/bloop360-hero.webp',
    galleryImages: ['/images/projects/bloop360-1.webp'],
    liveUrl: 'https://bloop360.com',
    featured: true,
    featuredSpan: 'half',
    order: 2,
  },
  {
    id: 'otokee',
    slug: 'otokee',
    title: 'Otokee',
    client: 'Otokee · Automotive Marketplace',
    year: '2025',
    discipline: 'Web',
    secondaryDisciplines: ['Branding'],
    tagline: {
      en: 'Editorial marketplace for classic & collector automobiles',
      fr: 'Marketplace éditoriale de voitures classiques et de collection',
    },
    summary: {
      en: 'Responsive marketplace and brand identity pairing gallery-grade photography with fast make/model discovery.',
      fr: 'Marketplace responsive et identité visuelle alliant photographie éditoriale et recherche structurée par constructeur.',
    },
    overview: {
      en: 'Crafted the wordmark, editorial design language, marque directory, and vehicle detail experience across desktop and mobile.',
      fr: 'Création du logotype, du langage éditorial, du répertoire des marques et des fiches véhicules desktop/mobile.',
    },
    challenge: {
      en: 'Bringing luxury editorial restraint to an automotive category dominated by cluttered listing portals.',
      fr: 'Apporter une retenue éditoriale haut de gamme dans un secteur automobile saturé de portails chargés.',
    },
    approach: {
      en: 'Crisp monochrome framing letting automotive photography carry warmth, backed by clean inline multi-criteria filters.',
      fr: 'Cadre monochrome épuré laissant la photographie porter l’émotion, soutenu par des filtres directs.',
    },
    kpis: [
      {
        value: 6,
        suffix: '+',
        label: { en: 'Multi-currency markets', fr: 'Devises & marchés' },
        detail: { en: 'QAR · USD · EUR · AED · SAR · KWD', fr: 'QAR · USD · EUR · AED · SAR · KWD' },
        barPercent: 90,
      },
      {
        value: 6,
        suffix: '+',
        label: { en: 'Partner showrooms', fr: 'Showrooms partenaires' },
        detail: { en: 'Doha · Lusail · Al Rayyan (Qatar)', fr: 'Doha · Lusail · Al Rayyan (Qatar)' },
        barPercent: 85,
      },
      {
        value: 12,
        suffix: '+',
        label: { en: 'Luxury & classic marques', fr: 'Constructeurs prestige' },
        detail: { en: 'Bugatti · Ferrari · Porsche · Rolls-Royce', fr: 'Bugatti · Ferrari · Porsche · Rolls-Royce' },
        barPercent: 92,
      },
      {
        value: 2,
        suffix: '×',
        label: { en: 'Desktop & Mobile UX', fr: 'UX Desktop & Mobile' },
        detail: { en: 'Comparator, alerts & seller flows', fr: 'Comparateur, alertes & vendeurs' },
        barPercent: 95,
      },
    ],
    deliverables: [
      { en: 'Responsive Marketplace UX/UI', fr: 'UX/UI Marketplace Responsive' },
      { en: 'Wordmark & Editorial Visual System', fr: 'Logotype & Système Éditorial' },
      { en: 'Search, Directory & Seller Flows', fr: 'Recherche, Répertoire & Vendeurs' },
    ],
    role: { en: 'Senior Product Designer & Art Director', fr: 'Senior Product Designer & DA' },
    tools: ['Figma', 'Adobe Creative Cloud', 'Design Systems'],
    heroImage: '/images/projects/otokee-hero.webp',
    galleryImages: ['/images/projects/otokee-1.webp'],
    liveUrl: 'https://otokee.com',
    featured: true,
    featuredSpan: 'half',
    order: 3,
  },
  {
    id: 'tod-ui-system',
    slug: 'tod-ui-system',
    title: 'TOD — UI & Design System',
    client: 'beIN MEDIA GROUP',
    year: '2021–2023',
    discipline: 'API',
    secondaryDisciplines: ['Mobile', 'Web'],
    tagline: {
      en: 'Cross-platform OTT streaming UI & tokenized design system',
      fr: 'Interface streaming OTT & design system multi-plateformes',
    },
    summary: {
      en: '0→1 streaming interface and tokenized component library powering TOD across iOS, Android, Web, and Smart TV.',
      fr: 'Interface streaming 0→1 et bibliothèque par tokens alimentant TOD sur iOS, Android, Web et Smart TV.',
    },
    overview: {
      en: 'Architected TOD’s digital product language from scratch—uniting live sports, cinema, series, and broadcast channels into one consistent system.',
      fr: 'Architecture complète de l’interface TOD de zéro — unifiant sport en direct, cinéma, séries et chaînes TV.',
    },
    challenge: {
      en: 'Scaling one brand-new streaming identity across 4 input paradigms (touch, mouse, remote) and LTR/RTL layouts.',
      fr: 'Déployer une identité streaming sur 4 plateformes (tactile, souris, télécommande) et mises en page LTR/RTL.',
    },
    approach: {
      en: 'Semantic tokens for dark viewing surfaces, contrast tiers, and modular live-match / VOD cards.',
      fr: 'Tokens sémantiques pour surfaces sombres, niveaux de contraste et cartes modulaires direct / VOD.',
    },
    kpis: [
      {
        value: 5,
        suffix: 'M+',
        label: { en: 'Google Play downloads', fr: 'Téléchargements Google Play' },
        detail: { en: 'TOD by beIN Android app', fr: 'Application Android TOD by beIN' },
        barPercent: 95,
      },
      {
        value: 24,
        label: { en: 'MENA countries live', fr: 'Pays MENA couverts' },
        detail: { en: 'Middle East & North Africa OTT', fr: 'Streaming OTT Moyen-Orient & Afrique du Nord' },
        barPercent: 96,
      },
      {
        value: 4,
        label: { en: 'Connected platforms', fr: 'Plateformes connectées' },
        detail: { en: 'iOS · Android · Web · Smart TV (4K)', fr: 'iOS · Android · Web · Smart TV (4K)' },
        barPercent: 100,
      },
      {
        value: 1,
        prefix: '0→',
        suffix: '',
        label: { en: 'Built from scratch', fr: 'Système conçu de zéro' },
        detail: { en: 'Native LTR & RTL token architecture', fr: 'Architecture tokens LTR & RTL native' },
        barPercent: 94,
      },
    ],
    deliverables: [
      { en: 'Cross-Platform Streaming UI', fr: 'UI Streaming Multi-Plateformes' },
      { en: 'Tokenized Component Library', fr: 'Bibliothèque de Composants par Tokens' },
      { en: 'Full Vertical Presentation Board', fr: 'Planche de Présentation Complète' },
    ],
    role: { en: 'Senior Creative & UI Systems Designer', fr: 'Senior Creative & UI Systems Designer' },
    tools: ['Figma', 'Design Tokens', 'Adobe XD', 'Design Systems'],
    heroImage: '/images/projects/tod-ui-hero.webp',
    galleryImages: [
      '/images/boards/tod-tod-user-interface.webp',
      '/images/projects/tod-ui-1.webp',
    ],
    liveUrl: 'https://www.tod.tv',
    featured: true,
    featuredSpan: 'wide',
    order: 4,
  },
  {
    id: 'bein-connect',
    slug: 'bein-connect',
    title: 'beIN CONNECT',
    client: 'beIN MEDIA GROUP',
    year: '2020–2022',
    discipline: 'Mobile',
    secondaryDisciplines: ['Web'],
    tagline: {
      en: 'Mobile streaming UI & key visual for live sports, series & movies',
      fr: 'Interface mobile streaming & key visual sport en direct, séries et films',
    },
    summary: {
      en: 'Refreshed mobile UI for beIN CONNECT—organizing live sports broadcasts, multi-channel guides, and VOD into one clear app.',
      fr: 'Refonte de l’interface mobile beIN CONNECT — structurant directs sportifs, grilles multi-chaînes et VOD.',
    },
    overview: {
      en: 'Aligned beIN’s flagship streaming mobile app with the refreshed parent brand identity while streamlining live match discovery.',
      fr: 'Alignement de l’application mobile phare beIN avec la nouvelle identité de marque et accès rapide aux matchs en direct.',
    },
    challenge: {
      en: 'Serving real-time sports viewers and entertainment browsers simultaneously on compact mobile screens.',
      fr: 'Servir simultanément les fans de direct sportif et les spectateurs VOD sur écran mobile.',
    },
    approach: {
      en: 'High-contrast live indicators, focused dark viewing surfaces, and intuitive channel-to-playback navigation.',
      fr: 'Indicateurs de direct à fort contraste, surfaces sombres dédiées et navigation rapide vers la lecture.',
    },
    kpis: [
      {
        value: 10,
        suffix: 'M+',
        label: { en: 'Google Play downloads', fr: 'Téléchargements Google Play' },
        detail: { en: 'beIN CONNECT (MENA) mobile app', fr: 'Application mobile beIN CONNECT (MENA)' },
        barPercent: 98,
      },
      {
        value: 24,
        label: { en: 'MENA countries served', fr: 'Pays MENA desservis' },
        detail: { en: 'iOS, Android, Web & Chromecast/AirPlay', fr: 'iOS, Android, Web & Chromecast/AirPlay' },
        barPercent: 95,
      },
      {
        value: 40,
        suffix: '+',
        label: { en: 'Live HD & 4K channels', fr: 'Chaînes HD & 4K en direct' },
        detail: { en: '24/7 sports, movies & VOD', fr: 'Sport en direct, cinéma & VOD 24/7' },
        barPercent: 92,
      },
      {
        value: 55,
        suffix: 'M+',
        label: { en: 'beIN global subscribers', fr: 'Abonnés mondiaux beIN' },
        detail: { en: 'beIN MEDIA GROUP ecosystem', fr: 'Écosystème beIN MEDIA GROUP' },
        barPercent: 100,
      },
    ],
    deliverables: [
      { en: 'Mobile UI Redesign (iOS & Android)', fr: 'Refonte UI Mobile (iOS & Android)' },
      { en: 'Live Channel & Match Navigation', fr: 'Navigation Direct & Matchs' },
      { en: 'Full UI & Key Visual Master Board', fr: 'Planche Complète UI & Key Visual' },
    ],
    role: { en: 'UI Designer', fr: 'UI Designer' },
    tools: ['Figma', 'Adobe Creative Cloud', 'Prototyping'],
    heroImage: '/images/projects/bein-connect-hero.webp',
    galleryImages: ['/images/boards/bein-bein-connect-ui-and-kv.webp'],
    featured: true,
    featuredSpan: 'half',
    order: 5,
  },
  {
    id: 'tod-branding',
    slug: 'tod-branding',
    title: 'TOD — Brand Identity',
    client: 'beIN MEDIA GROUP',
    year: '2021–2022',
    discipline: 'Branding',
    tagline: {
      en: '0→1 brand universe, logo system & guidelines for OTT launch',
      fr: 'Univers de marque 0→1, logotype et charte complète pour lancement OTT',
    },
    summary: {
      en: 'Complete visual identity for TOD—logo, color architecture, typography, and multi-platform style guide.',
      fr: 'Identité visuelle complète de TOD — logo, palette chromatique, typographie et charte multi-plateformes.',
    },
    overview: {
      en: 'Created TOD’s brand identity from zero so it stands credibly beside global OTT leaders across sports, cinema, and live TV.',
      fr: 'Création de zéro de l’identité TOD pour rivaliser avec les leaders OTT mondiaux sur le sport, le cinéma et la TV.',
    },
    challenge: {
      en: 'Flexing seamlessly between high-energy live football and prestige drama across 4 screen types.',
      fr: 'Fonctionner aussi bien sur l’énergie du sport en direct que sur le cinéma et les séries.',
    },
    approach: {
      en: 'Bold geometric wordmark, high-contrast color architecture, and screen-first typographic guidelines.',
      fr: 'Logotype géométrique fort, palette à fort contraste et règles typographiques pensées pour l’écran.',
    },
    kpis: [
      {
        value: 5,
        suffix: 'M+',
        label: { en: 'App downloads', fr: 'Téléchargements app' },
        detail: { en: 'TOD by beIN on Google Play', fr: 'TOD by beIN sur Google Play' },
        barPercent: 95,
      },
      {
        value: 24,
        label: { en: 'MENA launch countries', fr: 'Pays de lancement MENA' },
        detail: { en: 'Regional OTT brand rollout', fr: 'Déploiement de marque OTT régional' },
        barPercent: 96,
      },
      {
        value: 4,
        label: { en: 'Screen ecosystems', fr: 'Écosystèmes écrans' },
        detail: { en: 'iOS · Android · Web · Smart TV', fr: 'iOS · Android · Web · Smart TV' },
        barPercent: 92,
      },
      {
        value: 14,
        suffix: 'k px',
        label: { en: 'Master brand book', fr: 'Planche brand book' },
        detail: { en: '0→1 visual & motion identity', fr: 'Identité visuelle & motion 0→1' },
        barPercent: 100,
      },
    ],
    deliverables: [
      { en: 'Logo System & Brand Architecture', fr: 'Logotype & Architecture de Marque' },
      { en: 'Color, Type & Motion Guidelines', fr: 'Charte Couleurs, Typo & Motion' },
      { en: 'Full Master Brand Book Board', fr: 'Planche Brand Book Complète' },
    ],
    role: { en: 'Senior Creative & Brand Designer', fr: 'Senior Creative & Brand Designer' },
    tools: ['Illustrator', 'Photoshop', 'After Effects', 'Figma'],
    heroImage: '/images/projects/tod-branding-hero.webp',
    galleryImages: ['/images/boards/tod-tod-branding.webp'],
    featured: true,
    featuredSpan: 'half',
    order: 6,
  },
  {
    id: 'property-finder',
    slug: 'property-finder',
    title: 'Property Finder',
    client: 'Property Finder · UX Case Study',
    year: '2023',
    discipline: 'Web',
    tagline: {
      en: 'Property rental discovery, map search & listing UX case study',
      fr: 'Étude de cas UX/UI : recherche immobilière, carte et fiches biens',
    },
    summary: {
      en: 'End-to-end web UX case study streamlining multi-criteria rental filters, interactive maps, and listing comparison.',
      fr: 'Étude de cas web complète fluidifiant les filtres locatifs, l’exploration carte et la comparaison de biens.',
    },
    overview: {
      en: 'From discovery research and information architecture to wireframes, synchronized map search, and responsive listing UI.',
      fr: 'De la recherche utilisateur et l’architecture d’information jusqu’aux wireframes, vue carte et UI responsive.',
    },
    challenge: {
      en: 'Eliminating filter overload and fragmented map/list switching during high-intent property searches.',
      fr: 'Éliminer la surcharge de filtres et la rupture carte/liste lors de la recherche locative.',
    },
    approach: {
      en: 'Progressive filter disclosure, synchronized split map-and-listing layout, and standardized amenity cards.',
      fr: 'Dévoilement progressif des filtres, vue combinée carte/liste et fiches standardisées.',
    },
    kpis: [
      {
        value: 3,
        suffix: 'M+',
        label: { en: 'Monthly portal visits', fr: 'Visites mensuelles portail' },
        detail: { en: 'Property Finder UAE/Qatar benchmark', fr: 'Benchmark Property Finder ÉAU/Qatar' },
        barPercent: 94,
      },
      {
        value: 6,
        label: { en: 'MENA markets studied', fr: 'Marchés MENA étudiés' },
        detail: { en: 'UAE · Qatar · KSA · Egypt · Bahrain', fr: 'ÉAU · Qatar · Arabie · Égypte · Bahreïn' },
        barPercent: 86,
      },
      {
        value: 22,
        label: { en: 'Designed UX screens', fr: 'Écrans UX conçus' },
        detail: { en: 'Synchronized Map + List search UX', fr: 'Recherche synchronisée Carte + Liste' },
        barPercent: 92,
      },
      {
        value: 8,
        suffix: ' min',
        label: { en: 'Avg. session benchmark', fr: 'Durée moyenne session' },
        detail: { en: 'High-intent property comparison', fr: 'Comparaison immobilière forte intention' },
        barPercent: 88,
      },
    ],
    deliverables: [
      { en: 'UX Research, Personas & Flows', fr: 'Recherche UX, Personas & Flux' },
      { en: 'Interactive Map + Listing UI', fr: 'UI Recherche Carte + Liste' },
      { en: 'Responsive Web Screens', fr: 'Écrans Web Responsives' },
    ],
    role: { en: 'Product Designer (UX/UI)', fr: 'Product Designer (UX/UI)' },
    tools: ['Figma', 'UX Research', 'Wireframing', 'Prototyping'],
    heroImage: '/images/projects/property-finder-hero.webp',
    galleryImages: [
      '/images/projects/property-finder-1.webp',
      '/images/projects/property-finder-2.webp',
    ],
    featured: false,
    order: 7,
  },
  {
    id: 'job-search-platform',
    slug: 'job-search-platform',
    title: 'Job Search Platform',
    client: 'HR Tech · UX Case Study',
    year: '2023',
    discipline: 'SaaS',
    secondaryDisciplines: ['Web'],
    tagline: {
      en: 'End-to-end UX/UI case study for a modern job discovery SaaS',
      fr: 'Étude de cas UX/UI complète pour un SaaS de recherche d’emploi',
    },
    summary: {
      en: 'Structured recruitment platform spanning research, candidate application tracking, transparent job matching, and responsive UI.',
      fr: 'Plateforme de recrutement couvrant recherche UX, suivi de candidatures, matching lisible et UI responsive.',
    },
    overview: {
      en: 'Full UX case study removing friction from repetitive job applications, unclear requirements, and opaque hiring status.',
      fr: 'Étude de cas UX supprimant les frictions liées aux candidatures répétitives et au manque de visibilité.',
    },
    challenge: {
      en: 'Structuring dense role metadata, salary transparency, and application tracking without overwhelming candidates.',
      fr: 'Structurer filtres avancés, transparence salariale et suivi de candidatures sans surcharger l’écran.',
    },
    approach: {
      en: 'Personas, journey maps, iterative wireframes, and a high-contrast SaaS component system.',
      fr: 'Personas, parcours utilisateurs, wireframes itératifs et système de composants SaaS clair.',
    },
    kpis: [
      {
        value: 21,
        label: { en: 'Case study screens', fr: 'Écrans d’étude de cas' },
        detail: { en: 'Research, wireframes & high-fi UI', fr: 'Recherche, wireframes & UI haute fidélité' },
        barPercent: 90,
      },
      {
        value: 5,
        label: { en: 'Core hiring flows', fr: 'Parcours recrutement' },
        detail: { en: 'Discovery, match, apply & tracking', fr: 'Recherche, matching, candidature & suivi' },
        barPercent: 88,
      },
      {
        value: 3,
        label: { en: 'Steps to apply', fr: 'Étapes pour postuler' },
        detail: { en: 'Eliminating repetitive form friction', fr: 'Suppression des formulaires répétitifs' },
        barPercent: 94,
      },
      {
        value: 100,
        suffix: '%',
        label: { en: 'Research-backed UX', fr: 'UX validé recherche' },
        detail: { en: 'Personas, journeys & usability tests', fr: 'Personas, parcours & tests utilisateurs' },
        barPercent: 100,
      },
    ],
    deliverables: [
      { en: 'UX Research & Journey Mapping', fr: 'Recherche UX & Parcours' },
      { en: 'Wireframes & IA Architecture', fr: 'Wireframes & Architecture' },
      { en: 'High-Fidelity SaaS UI', fr: 'UI SaaS Haute Fidélité' },
    ],
    role: { en: 'UX/UI Product Designer', fr: 'UX/UI Product Designer' },
    tools: ['Figma', 'User Research', 'Prototyping', 'Design Systems'],
    heroImage: '/images/projects/job-search-hero.webp',
    galleryImages: [
      '/images/projects/job-search-1.webp',
      '/images/projects/job-search-2.webp',
    ],
    featured: false,
    order: 8,
  },
  {
    id: 'restaurant-mobile-app',
    slug: 'restaurant-mobile-app',
    title: 'Fast-Food Order & Pay App',
    client: 'Mobile UX Case Study',
    year: '2023',
    discipline: 'Mobile',
    tagline: {
      en: 'Mobile app UX/UI for frictionless restaurant ordering & checkout',
      fr: 'Application mobile UX/UI de commande et paiement rapide',
    },
    summary: {
      en: 'Complete mobile UX case study streamlining menu browsing, one-handed meal customization, and fast in-app payment.',
      fr: 'Étude de cas mobile fluidifiant menu, personnalisation à une main et paiement rapide intégré.',
    },
    overview: {
      en: 'Designed to eliminate queue friction—from discovery research and wireframes to usability-tested checkout.',
      fr: 'Conçue pour supprimer l’attente — de la recherche initiale jusqu’au paiement testé avec utilisateurs.',
    },
    challenge: {
      en: 'Making multi-step meal customization fast enough to finish one-handed without cart abandonment.',
      fr: 'Rendre la personnalisation de menus fluide à une main sans abandon de panier.',
    },
    approach: {
      en: 'Visual menu cards, progressive customization sheets, persistent cart summary, and streamlined checkout.',
      fr: 'Cartes de menu visuelles, feuilles progressives, récapitulatif persistant et paiement épuré.',
    },
    kpis: [
      {
        value: 22,
        label: { en: 'Mobile screens & flows', fr: 'Écrans & flux mobiles' },
        detail: { en: 'End-to-end iOS & Android prototype', fr: 'Prototype complet iOS & Android' },
        barPercent: 90,
      },
      {
        value: 3,
        label: { en: 'Taps to checkout', fr: 'Étapes vers paiement' },
        detail: { en: 'Fast one-handed order completion', fr: 'Commande rapide à une main' },
        barPercent: 95,
      },
      {
        value: 1,
        label: { en: 'Thumb-zone ergonomics', fr: 'Ergonomie à une main' },
        detail: { en: 'Progressive customization sheets', fr: 'Personnalisation progressive fluide' },
        barPercent: 92,
      },
      {
        value: 100,
        suffix: '%',
        label: { en: 'Usability tested', fr: 'Testé utilisateurs' },
        detail: { en: 'Validated cart & payment clarity', fr: 'Clarté panier & paiement validée' },
        barPercent: 100,
      },
    ],
    deliverables: [
      { en: 'Mobile UX Research & Usability', fr: 'Recherche UX & Tests Mobile' },
      { en: 'Customization & Checkout Flows', fr: 'Parcours Personnalisation & Paiement' },
      { en: 'High-Fidelity Mobile Prototype', fr: 'Prototype Mobile Haute Fidélité' },
    ],
    role: { en: 'Mobile UX/UI Designer', fr: 'Mobile UX/UI Designer' },
    tools: ['Figma', 'Mobile Prototyping', 'Usability Testing'],
    heroImage: '/images/projects/mobile-app-hero.webp',
    galleryImages: ['/images/projects/mobile-app-1.webp'],
    featured: false,
    order: 9,
  },
  {
    id: 'bein-news-rebranding',
    slug: 'bein-news-rebranding',
    title: 'beIN NEWS — Rebranding',
    client: 'beIN MEDIA GROUP',
    year: '2018–2021',
    discipline: 'Branding',
    secondaryDisciplines: ['API'],
    tagline: {
      en: 'Channel rebranding & real-time broadcast UI system (Vizrt)',
      fr: 'Refonte d’identité de chaîne & interface broadcast temps réel (Vizrt)',
    },
    summary: {
      en: 'Complete channel branding and real-time broadcast interface designed with On-Air Graphics and Vizrt teams.',
      fr: 'Identité complète et interface d’antenne temps réel conçues avec les équipes On-Air Graphics et Vizrt.',
    },
    overview: {
      en: 'Delivered an authoritative visual identity and live graphics system built for continuous 24/7 news broadcasting.',
      fr: 'Identité visuelle rigoureuse et système graphique en direct pensés pour l’information continue 24/7.',
    },
    challenge: {
      en: 'Ensuring instant legibility for tickers, lower thirds, and breaking news banners over live video.',
      fr: 'Garantir une lisibilité immédiate des bandeaux et synthés par-dessus la vidéo en direct.',
    },
    approach: {
      en: 'Strict broadcast grid and contrast system engineered directly around Vizrt real-time constraints.',
      fr: 'Grille broadcast stricte et contrastes pensés directement autour des contraintes Vizrt.',
    },
    kpis: [
      {
        value: 55,
        suffix: 'M+',
        label: { en: 'Global beIN subscribers', fr: 'Abonnés mondiaux beIN' },
        detail: { en: '43+ countries across 5 continents', fr: '43+ pays sur 5 continents' },
        barPercent: 100,
      },
      {
        value: 24,
        suffix: '/7',
        label: { en: 'Live news broadcast', fr: 'Diffusion continue 24/7' },
        detail: { en: 'Real-time Vizrt ticker & banners', fr: 'Bandeaux & synthés temps réel Vizrt' },
        barPercent: 96,
      },
      {
        value: 3,
        label: { en: 'Broadcast languages', fr: 'Langues d’antenne' },
        detail: { en: 'Arabic · English · French', fr: 'Arabe · Anglais · Français' },
        barPercent: 90,
      },
    ],
    deliverables: [
      { en: 'Channel Identity & Broadcast UI', fr: 'Identité Chaîne & UI Broadcast' },
      { en: 'Lower-Thirds & Breaking News System', fr: 'Système Synthés & Breaking News' },
      { en: 'Full Rebranding Master Board', fr: 'Planche Refonte Complète' },
    ],
    role: { en: 'Senior Branding & Interface Designer', fr: 'Senior Branding & Interface Designer' },
    tools: ['Adobe Creative Cloud', 'After Effects', 'Vizrt'],
    heroImage: '/images/projects/bein-news-hero.webp',
    galleryImages: ['/images/boards/bein-bein-news-channel.webp'],
    featured: false,
    order: 10,
  },

  // =========================================================================
  // 11–18: DISSOCIATED beIN MEDIA GROUP PROJECTS (8 STANDALONE PAGES)
  // =========================================================================
  {
    id: 'bein-channel-identity',
    slug: 'bein-channel-identity',
    title: 'beIN — Channel Identity',
    client: 'beIN MEDIA GROUP · Doha',
    year: '2017–2021',
    discipline: 'Branding',
    secondaryDisciplines: ['API'],
    tagline: {
      en: 'Visual identity & on-air interface system across entertainment & sports channels',
      fr: 'Identité visuelle & système d’interface antenne multi-chaînes',
    },
    summary: {
      en: 'Distinct yet unified channel identities created for beIN SPORTS, beIN SERIES, beIN MOVIES, and beIN GOURMET.',
      fr: 'Identités de chaînes distinctes et cohérentes conçues pour beIN SPORTS, SERIES, MOVIES et GOURMET.',
    },
    overview: {
      en: 'Established color systems, channel bugs, idents, and screen layouts so every entertainment and sports channel feels unmistakable on air.',
      fr: 'Création des codes couleurs, habillages antenne et gabarits écrans pour rendre chaque chaîne immédiatement identifiable.',
    },
    challenge: {
      en: 'Giving each genre its own editorial character while keeping instant affiliation with the beIN master brand.',
      fr: 'Donner à chaque genre sa personnalité éditoriale tout en conservant le lien immédiat avec la marque mère beIN.',
    },
    approach: {
      en: 'Modular color coding, disciplined typographic hierarchy, and scalable broadcast screen templates.',
      fr: 'Codage couleur modulaire, hiérarchie typographique rigoureuse et gabarits broadcast évolutifs.',
    },
    kpis: [
      {
        value: 40,
        suffix: '+',
        label: { en: 'HD & 4K MENA channels', fr: 'Chaînes HD & 4K MENA' },
        detail: { en: 'Sports, series, cinema & gourmet', fr: 'Sport, séries, cinéma & gourmet' },
        barPercent: 95,
      },
      {
        value: 24,
        label: { en: 'MENA countries on air', fr: 'Pays MENA diffusés' },
        detail: { en: '55M+ global beIN subscribers', fr: '55 M+ abonnés mondiaux beIN' },
        barPercent: 98,
      },
    ],
    deliverables: [
      { en: 'Multi-Channel Visual Identity System', fr: 'Système d’Identité Multi-Chaînes' },
      { en: 'beIN SERIES & GOURMET Screen Graphics', fr: 'Habillages beIN SERIES & GOURMET' },
    ],
    role: { en: 'Senior Brand & Interface Designer', fr: 'Senior Brand & Interface Designer' },
    tools: ['Illustrator', 'Photoshop', 'After Effects', 'Brand Systems'],
    heroImage: '/images/projects/bein-channel-identity-hero.webp',
    galleryImages: ['/images/boards/bein-channel-identity.webp'],
    featured: false,
    order: 11,
  },
  {
    id: 'bein-branding-logotheque',
    slug: 'bein-branding-logotheque',
    title: 'beIN — Branding & Logothèque',
    client: 'beIN MEDIA GROUP · Doha',
    year: '2017–2022',
    discipline: 'Branding',
    secondaryDisciplines: ['API'],
    tagline: {
      en: 'Unified logo architecture & brand system across beIN Media Group',
      fr: 'Architecture de logos unifiée & logothèque du groupe beIN',
    },
    summary: {
      en: 'Comprehensive logo architecture standardizing sports, cinema, news, kids, and lifestyle sub-brands under one geometric grid.',
      fr: 'Architecture logotypique complète unifiant les sous-marques sport, cinéma, news, jeunesse et lifestyle sous une grille géométrique commune.',
    },
    overview: {
      en: 'Brand custodian for beIN Media Group’s global rebrand—defining lockup proportions, clearspace rules, and multilingual AR/EN/FR adaptations.',
      fr: 'Gardien de la refonte globale beIN — définition des proportions, zones de protection et adaptations multilingues AR/EN/FR.',
    },
    challenge: {
      en: 'Unifying dozens of legacy sub-channel marks into a disciplined, future-proof brand hierarchy.',
      fr: 'Unifier des dizaines de logos historiques en une hiérarchie de marque disciplinée et pérenne.',
    },
    approach: {
      en: 'Single geometric grid, precision lockup ratios, and strict contrast rules across TV, digital, and print.',
      fr: 'Grille géométrique unique, ratios de verrouillage précis et règles de contraste TV, digital et print.',
    },
    kpis: [
      {
        value: 43,
        suffix: '+',
        label: { en: 'Countries worldwide', fr: 'Pays dans le monde' },
        detail: { en: '5 continents · 9 languages', fr: '5 continents · 9 langues' },
        barPercent: 96,
      },
      {
        value: 55,
        suffix: 'M+',
        label: { en: 'Global subscribers', fr: 'Abonnés mondiaux' },
        detail: { en: 'Unified master logothèque', fr: 'Logothèque maîtresse unifiée' },
        barPercent: 100,
      },
    ],
    deliverables: [
      { en: 'Master Channel Logothèque', fr: 'Logothèque Maîtresse' },
      { en: 'Multilingual Brand Lockup Guidelines', fr: 'Charte de Verrouillage Multilingue' },
    ],
    role: { en: 'Senior Brand Designer', fr: 'Senior Brand Designer' },
    tools: ['Illustrator', 'Brand Architecture', 'Design Guidelines'],
    heroImage: '/images/projects/bein-logotheque-hero.webp',
    galleryImages: ['/images/boards/bein-branding-logotheque.webp'],
    featured: false,
    order: 12,
  },
  {
    id: 'bein-world-cup-russia-2018',
    slug: 'bein-world-cup-russia-2018',
    title: 'beIN — FIFA World Cup Russia 2018',
    client: 'beIN MEDIA GROUP · Doha',
    year: '2018',
    discipline: 'Campaigns',
    secondaryDisciplines: ['Branding'],
    tagline: {
      en: 'Global broadcast identity & multi-channel campaign for FIFA World Cup 2018',
      fr: 'Identité broadcast mondiale & campagne 360° Coupe du Monde FIFA 2018',
    },
    summary: {
      en: 'Flagship broadcast campaign visuals, key artworks, and on-air identity powering beIN’s coverage of FIFA World Cup Russia 2018.',
      fr: 'Visuels phares, key artworks et identité antenne portant la couverture beIN de la Coupe du Monde FIFA 2018.',
    },
    overview: {
      en: 'Crafted the visual universe spanning studio branding, matchday promos, digital banners, and social storytelling for MENA’s flagship broadcast event.',
      fr: 'Création de l’univers visuel couvrant habillage studio, promos matchs, bannières digitales et contenus sociaux.',
    },
    challenge: {
      en: 'Capturing the scale and emotion of the World Cup across hundreds of live matches and multiple broadcast languages.',
      fr: 'Capturer l’ampleur et l’émotion de la Coupe du Monde sur des centaines de matchs et plusieurs langues.',
    },
    approach: {
      en: 'High-energy photographic compositing anchored by bold tournament typography and modular matchday layouts.',
      fr: 'Compositions photographiques dynamiques structurées par une typographie forte et des gabarits modulaires.',
    },
    kpis: [
      {
        value: 121,
        suffix: 'M+',
        label: { en: 'Digital tournament views', fr: 'Vues digitales tournoi' },
        detail: { en: 'beIN official World Cup 2018 report', fr: 'Rapport officiel beIN Mondial 2018' },
        barPercent: 98,
      },
      {
        value: 24,
        label: { en: 'MENA countries live', fr: 'Pays MENA en direct' },
        detail: { en: 'All 64 FIFA World Cup matches', fr: 'Les 64 matchs de la Coupe du Monde' },
        barPercent: 95,
      },
    ],
    deliverables: [
      { en: 'FIFA World Cup 2018 Key Visuals', fr: 'Key Visuals Coupe du Monde 2018' },
      { en: 'Broadcast, OOH & Social Asset Kit', fr: 'Kit Broadcast, Affichage & Social' },
    ],
    role: { en: 'Senior Creative Designer', fr: 'Senior Creative Designer' },
    tools: ['Photoshop', 'Illustrator', 'Broadcast Design'],
    heroImage: '/images/marquee/30-bein-fifa-world-cup-russia-2018.webp',
    galleryImages: ['/images/boards/bein-world-cup-russia-2018.webp'],
    featured: false,
    order: 13,
  },
  {
    id: 'bein-on-air-graphics',
    slug: 'bein-on-air-graphics',
    title: 'beIN — Diverse On-Air Graphics',
    client: 'beIN MEDIA GROUP · Doha',
    year: '2017–2021',
    discipline: 'Campaigns',
    secondaryDisciplines: ['Branding'],
    tagline: {
      en: 'Broadcast graphics packages, scorebugs & live studio visual systems',
      fr: 'Habillages antenne, scorebugs & systèmes graphiques plateau TV',
    },
    summary: {
      en: 'Real-time broadcast graphics, matchday packages, and studio screens designed for UEFA Champions League, Premier League, and beIN shows.',
      fr: 'Habillages antenne temps réel, packs matchs et écrans plateau conçus pour la Ligue des Champions, Premier League et émissions beIN.',
    },
    overview: {
      en: 'Designed high-legibility broadcast graphics balancing rapid live sports statistics with cinematic studio presentation.',
      fr: 'Conception de graphismes d’antenne ultra-lisibles alliant statistiques sportives en direct et mise en scène studio.',
    },
    challenge: {
      en: 'Keeping live sports data readable across every screen size while maintaining signature broadcast energy.',
      fr: 'Assurer la lisibilité des données sportives en direct sur tous les écrans tout en gardant l’énergie antenne.',
    },
    approach: {
      en: 'Disciplined broadcast safe zones, sharp contrast ratios, and modular motion-ready graphic components.',
      fr: 'Zones de sécurité broadcast strictes, contrastes maîtrisés et composants graphiques prêts pour l’animation.',
    },
    kpis: [
      { value: 24, suffix: '/7', label: { en: 'On-air live deployment', fr: 'Diffusion antenne 24/7' }, barPercent: 100 },
      { value: 10, suffix: '+', label: { en: 'Major sports leagues', fr: 'Grandes compétitions' }, barPercent: 92 },
    ],
    deliverables: [
      { en: 'Live Broadcast Graphics & Studio Screens', fr: 'Habillages Antenne & Écrans Studio' },
      { en: 'Matchday Packaging & Motion Specs', fr: 'Packs Matchday & Specs Motion' },
    ],
    role: { en: 'Senior Creative Designer', fr: 'Senior Creative Designer' },
    tools: ['Photoshop', 'Illustrator', 'After Effects', 'Vizrt'],
    heroImage: '/images/marquee/28-bein-diverse-on-air-graphics.webp',
    galleryImages: ['/images/boards/bein-on-air-graphics.webp'],
    featured: false,
    order: 14,
  },
  {
    id: 'bein-social-media-posters',
    slug: 'bein-social-media-posters',
    title: 'beIN — Main Events & On-Air Posters',
    client: 'beIN MEDIA GROUP · Doha',
    year: '2017–2022',
    discipline: 'Campaigns',
    tagline: {
      en: 'High-impact matchday posters, key artworks & social event campaigns',
      fr: 'Affiches grands événements, key artworks & visuels sociaux sportifs',
    },
    summary: {
      en: 'Editorial matchday artworks and promotional posters spotlighting global football derbies, tennis Grand Slams, and major finals.',
      fr: 'Affiches éditoriales et visuels promotionnels célébrant les grands derbies, tournois du Grand Chelem et finales internationales.',
    },
    overview: {
      en: 'Series of bold visual compositions engineered to stop feeds on social media and anchor on-air match promos.',
      fr: 'Série de compositions visuelles percutantes pensées pour capter l’attention sur les réseaux sociaux et à l’antenne.',
    },
    challenge: {
      en: 'Delivering distinctive creative concepts week after week under fast-paced live sports schedules.',
      fr: 'Produire des directions artistiques distinctives chaque semaine au rythme intense du calendrier sportif.',
    },
    approach: {
      en: 'Dramatic lighting, bespoke photo-manipulation, and sharp typographic framing across Arabic and English formats.',
      fr: 'Éclairages dramatiques, photomontages soignés et cadrages typographiques adaptés en arabe et en anglais.',
    },
    kpis: [
      { value: 100, suffix: '%', label: { en: 'Bespoke key artworks', fr: 'Key artworks sur mesure' }, barPercent: 96 },
      { value: 2, label: { en: 'On-Air & Social formats', fr: 'Formats Antenne & Social' }, barPercent: 90 },
    ],
    deliverables: [
      { en: 'Main Event Promotional Posters', fr: 'Affiches Grands Événements' },
      { en: 'Social Media & On-Air Key Artworks', fr: 'Visuels Social Media & Antenne' },
    ],
    role: { en: 'Senior Creative Designer', fr: 'Senior Creative Designer' },
    tools: ['Photoshop', 'Illustrator', 'Photo Compositing'],
    heroImage: '/images/marquee/31-bein-diverse-on-air-posters.webp',
    galleryImages: ['/images/boards/bein-social-media-and-on-air-posters.webp'],
    featured: false,
    order: 15,
  },
  {
    id: 'bein-afcon-2017',
    slug: 'bein-afcon-2017',
    title: 'beIN — AFCON 2017 Campaign',
    client: 'beIN MEDIA GROUP · Doha',
    year: '2017',
    discipline: 'Campaigns',
    tagline: {
      en: 'Africa Cup of Nations broadcast identity & promotional campaign',
      fr: 'Identité broadcast & campagne promotionnelle CAN 2017',
    },
    summary: {
      en: 'Vibrant visual system and multi-channel promotional campaign celebrating the 2017 Africa Cup of Nations on beIN SPORTS.',
      fr: 'Système visuel vibrant et campagne multi-canal célébrant la Coupe d’Afrique des Nations 2017 sur beIN SPORTS.',
    },
    overview: {
      en: 'Combined rich African graphic patterns with dynamic football photography across TV promos, digital banners, and print.',
      fr: 'Alliance de motifs graphiques africains contemporains et de photographie sportive dynamique en TV, digital et print.',
    },
    challenge: {
      en: 'Honoring the cultural vibrancy of AFCON while fitting seamlessly within beIN SPORTS broadcast architecture.',
      fr: 'Célébrer la richesse culturelle de la CAN tout en s’intégrant naturellement à l’identité beIN SPORTS.',
    },
    approach: {
      en: 'Bespoke geometric motifs, saturated contrast palettes, and energetic player focal compositions.',
      fr: 'Motifs géométriques originaux, palette contrastée vibrante et mises en scène dynamiques des joueurs.',
    },
    kpis: [
      { value: 16, label: { en: 'Competing nations', fr: 'Nations représentées' }, barPercent: 90 },
      { value: 360, suffix: '°', label: { en: 'TV, Digital & OOH', fr: 'TV, Digital & Affichage' }, barPercent: 95 },
    ],
    deliverables: [
      { en: 'AFCON 2017 Tournament Key Visual', fr: 'Key Visual Tournoi CAN 2017' },
      { en: 'Multi-Channel Promo & Print Rollout', fr: 'Déclinaisons Promo & Print' },
    ],
    role: { en: 'Senior Creative Designer', fr: 'Senior Creative Designer' },
    tools: ['Photoshop', 'Illustrator', 'Art Direction'],
    heroImage: '/images/marquee/26-bein-afcon-2017.webp',
    galleryImages: ['/images/boards/bein-afcon-2017-campaign.webp'],
    featured: false,
    order: 16,
  },
  {
    id: 'bein-summer-campaign',
    slug: 'bein-summer-campaign',
    title: 'beIN — Summer Campaign',
    client: 'beIN MEDIA GROUP · Doha',
    year: '2018–2019',
    discipline: 'Campaigns',
    tagline: {
      en: 'Seasonal entertainment & sports subscription campaign across MENA',
      fr: 'Campagne saisonnière d’abonnement sport & divertissement MENA',
    },
    summary: {
      en: 'Bright seasonal acquisition campaign showcasing beIN’s summer line-up of movies, family entertainment, and international tournaments.',
      fr: 'Campagne d’acquisition estivale mettant en avant films, divertissement familial et tournois internationaux sur beIN.',
    },
    overview: {
      en: 'Crafted sunny, playful visual storytelling designed to drive summer package sign-ups across retail, outdoor, and digital touchpoints.',
      fr: 'Direction artistique lumineuse et ludique conçue pour stimuler les abonnements estivaux en point de vente, affichage et digital.',
    },
    challenge: {
      en: 'Shifting audience perception beyond football during the off-season to spotlight beIN’s full entertainment catalog.',
      fr: 'Élargir la perception au-delà du football hors saison en valorisant tout le catalogue cinéma et divertissement.',
    },
    approach: {
      en: 'Vibrant seasonal color blocking, approachable lifestyle art direction, and clear offer hierarchy.',
      fr: 'Palette estivale énergique, direction artistique lifestyle accessible et hiérarchie d’offre limpide.',
    },
    kpis: [
      { value: 360, suffix: '°', label: { en: 'Retail, OOH & Digital', fr: 'Retail, Affichage & Digital' }, barPercent: 92 },
      { value: 100, suffix: '%', label: { en: 'Multi-genre catalog', fr: 'Catalogue multi-genres' }, barPercent: 95 },
    ],
    deliverables: [
      { en: 'Summer Acquisition Key Visuals', fr: 'Key Visuals Campagne Été' },
      { en: 'OOH, Digital & Point-of-Sale Kit', fr: 'Kit Affichage, Digital & PLV' },
    ],
    role: { en: 'Senior Creative Designer', fr: 'Senior Creative Designer' },
    tools: ['Photoshop', 'Illustrator', 'Campaign Design'],
    heroImage: '/images/marquee/27-bein-summer-campaign.webp',
    galleryImages: ['/images/boards/bein-summer-campaign.webp'],
    featured: false,
    order: 17,
  },
  {
    id: 'bein-ramadan-campaigns',
    slug: 'bein-ramadan-campaigns',
    title: 'beIN — Ramadan Campaigns',
    client: 'beIN MEDIA GROUP · Doha',
    year: '2018–2021',
    discipline: 'Campaigns',
    tagline: {
      en: 'Seasonal Ramadan visual identity & multi-channel storytelling',
      fr: 'Identité visuelle Ramadan & campagnes saisonnières multi-canal',
    },
    summary: {
      en: 'Warm, culturally rooted Ramadan campaigns uniting exclusive drama series, family programming, and culinary shows on beIN.',
      fr: 'Campagnes Ramadan chaleureuses et ancrées culturellement, réunissant séries exclusives, programmes familiaux et cuisine sur beIN.',
    },
    overview: {
      en: 'Developed contemporary ornamental motifs, gold-and-plum lighting palettes, and refined typography for prime-time Ramadan viewership.',
      fr: 'Création de motifs contemporains, lumières or et prune et typographie raffinée pour les audiences prime-time du Ramadan.',
    },
    challenge: {
      en: 'Standing out during the most competitive television season of the year across the MENA region.',
      fr: 'Se démarquer durant la saison télévisuelle la plus compétitive de l’année dans toute la région MENA.',
    },
    approach: {
      en: 'Modern geometric lantern motifs paired with warm editorial portraiture and clean multi-platform adaptation.',
      fr: 'Motifs géométriques contemporains associés à des portraits chaleureux et une déclinaison fluide sur tous les supports.',
    },
    kpis: [
      { value: 30, label: { en: 'Prime-time days', fr: 'Jours de prime-time' }, barPercent: 94 },
      { value: 360, suffix: '°', label: { en: 'On-Air, OOH & Social', fr: 'Antenne, Affichage & Social' }, barPercent: 95 },
    ],
    deliverables: [
      { en: 'Ramadan Seasonal Visual Identity', fr: 'Identité Visuelle Ramadan' },
      { en: 'Drama, Gourmet & Family Show Posters', fr: 'Affiches Séries, Gourmet & Famille' },
    ],
    role: { en: 'Senior Creative Designer', fr: 'Senior Creative Designer' },
    tools: ['Photoshop', 'Illustrator', 'Art Direction'],
    heroImage: '/images/marquee/29-bein-ramadan-campaign.webp',
    galleryImages: ['/images/boards/bein-ramadan-campaigns.webp'],
    featured: false,
    order: 18,
  },

  // =========================================================================
  // 19–20: DISSOCIATED TOD CAMPAIGN PROJECTS (2 STANDALONE PAGES)
  // =========================================================================
  {
    id: 'tod-beckham',
    slug: 'tod-beckham',
    title: 'TOD × David Beckham',
    client: 'beIN MEDIA GROUP · TOD',
    year: '2022',
    discipline: 'Campaigns',
    secondaryDisciplines: ['Branding'],
    tagline: {
      en: 'Global streaming launch campaign featuring David Beckham',
      fr: 'Campagne de lancement mondiale avec David Beckham',
    },
    summary: {
      en: 'Celebrity-led launch campaign visuals introducing TOD’s streaming platform across MENA ahead of FIFA World Cup 2022.',
      fr: 'Visuels de lancement avec David Beckham introduisant la plateforme de streaming TOD avant la Coupe du Monde 2022.',
    },
    overview: {
      en: 'Translated TOD’s brand codes into bold celebrity key visuals deployed across OOH billboards, digital takeovers, and in-app banners.',
      fr: 'Traduction des codes de marque TOD en key visuals impactants déployés en affichage, digital et in-app.',
    },
    challenge: {
      en: 'Building instant credibility and excitement for a brand-new OTT platform on the world stage.',
      fr: 'Installer une notoriété immédiate et internationale pour une toute nouvelle plateforme OTT.',
    },
    approach: {
      en: 'High-contrast portrait direction locked cleanly to TOD’s geometric wordmark and signature yellow/obsidian palette.',
      fr: 'Direction portrait à fort contraste ancrée sur le logotype TOD et sa palette jaune/obsidienne.',
    },
    kpis: [
      {
        value: 5,
        suffix: 'M+',
        label: { en: 'TOD app downloads', fr: 'Téléchargements app TOD' },
        detail: { en: 'Google Play MENA streaming launch', fr: 'Lancement streaming MENA Google Play' },
        barPercent: 95,
      },
      {
        value: 5.4,
        decimals: 1,
        suffix: 'B',
        label: { en: 'World Cup 2022 views', fr: 'Vues Mondial 2022' },
        detail: { en: 'beIN MENA cumulative audience', fr: 'Audience cumulée beIN MENA' },
        barPercent: 100,
      },
    ],
    deliverables: [
      { en: 'TOD × David Beckham Key Visuals', fr: 'Key Visuals TOD × David Beckham' },
      { en: 'OOH & Digital Takeover Adaptations', fr: 'Déclinaisons Affichage & Digital' },
    ],
    role: { en: 'Senior Creative Designer', fr: 'Senior Creative Designer' },
    tools: ['Photoshop', 'Illustrator', 'Art Direction'],
    heroImage: '/images/marquee/12-tod-featuring-david-beckham.webp',
    galleryImages: ['/images/boards/tod-tod-beckham.webp'],
    featured: false,
    order: 19,
  },
  {
    id: 'tod-campaign',
    slug: 'tod-campaign',
    title: 'TOD — 360° Launch Campaign',
    client: 'beIN MEDIA GROUP · TOD',
    year: '2022',
    discipline: 'Campaigns',
    secondaryDisciplines: ['Branding'],
    tagline: {
      en: '“Don’t miss any moment, wherever you are” — multi-screen OTT launch',
      fr: '« Ne manquez aucun instant, où que vous soyez » — lancement OTT multi-écrans',
    },
    summary: {
      en: 'Multi-market acquisition campaign highlighting TOD’s unique mix of live sports and on-demand streaming on every device.',
      fr: 'Campagne d’acquisition multi-marchés mettant en avant l’offre unique de TOD mêlant direct sportif et VOD sur tous les écrans.',
    },
    overview: {
      en: 'Positioned TOD as the go-anywhere streaming platform—bringing live football, series, and cinema from the stadium straight to mobile, tablet, and TV.',
      fr: 'Positionnement de TOD comme plateforme nomade — du stade jusqu’au mobile, à la tablette et à la Smart TV.',
    },
    challenge: {
      en: 'Communicating live + VOD versatility in a single glance across fast-scrolling digital and outdoor media.',
      fr: 'Communiquer la polyvalence direct + VOD en un seul coup d’œil en affichage et sur le digital.',
    },
    approach: {
      en: 'Cinematic device-in-context storytelling framed by TOD’s unmistakable geometric yellow accents and bilingual Arabic/English copy.',
      fr: 'Mise en scène cinématographique des écrans en situation réelle, cadrée par les codes jaunes TOD en arabe et en anglais.',
    },
    kpis: [
      {
        value: 24,
        label: { en: 'MENA countries live', fr: 'Pays MENA couverts' },
        detail: { en: '5M+ TOD Google Play downloads', fr: '5 M+ téléchargements TOD Google Play' },
        barPercent: 95,
      },
      {
        value: 1.1,
        decimals: 1,
        suffix: 'B',
        label: { en: 'beIN digital video views', fr: 'Vues vidéo digitales beIN' },
        detail: { en: 'World Cup 2022 streaming cycle', fr: 'Cycle streaming Coupe du Monde 2022' },
        barPercent: 98,
      },
    ],
    deliverables: [
      { en: '360° Launch Campaign Key Visuals', fr: 'Key Visuals Campagne de Lancement' },
      { en: 'OOH, Social & Performance Ads', fr: 'Affichage, Social & Ads Performance' },
    ],
    role: { en: 'Senior Creative Designer', fr: 'Senior Creative Designer' },
    tools: ['Photoshop', 'Illustrator', 'Campaign Art Direction'],
    heroImage: '/images/projects/tod-campaign-hero.webp',
    galleryImages: ['/images/boards/tod-tod-campaign.webp'],
    featured: false,
    order: 20,
  },

  // =========================================================================
  // 21–40: DISSOCIATED GLOBAL & REGIONAL BRAND PROJECTS (20 STANDALONE PAGES)
  // =========================================================================
  {
    id: 'coca-cola-grinta',
    slug: 'coca-cola-grinta',
    title: 'Coca-Cola — Grinta',
    client: 'The Coca-Cola Company · FP7 McCann',
    year: '2014–2016',
    discipline: 'Campaigns',
    secondaryDisciplines: ['Branding'],
    tagline: {
      en: 'Award-winning 360° football passion campaign & custom typography',
      fr: 'Campagne 360° passion football & typographie sur mesure',
    },
    summary: {
      en: 'High-energy integrated campaign celebrating Tunisian football “Grinta” across packaging, OOH billboards, activations, and digital.',
      fr: 'Campagne intégrée énergique célébrant la « Grinta » du football tunisien en packaging, affichage, activations et digital.',
    },
    overview: {
      en: 'Directed the visual identity, custom Arabic/Latin lettering, and multi-channel rollout uniting fans around Coca-Cola’s iconic red energy.',
      fr: 'Direction artistique, lettrage sur mesure arabe/latin et déploiement multi-canal autour de l’énergie rouge emblématique de Coca-Cola.',
    },
    challenge: {
      en: 'Translating an authentic local cultural expression into a bold visual language worthy of Coca-Cola’s global brand equity.',
      fr: 'Traduire une expression culturelle locale authentique en un langage visuel à la hauteur des standards mondiaux de Coca-Cola.',
    },
    approach: {
      en: 'Expressive bespoke lettering, dynamic red-and-white visual architecture, and cohesive 360° execution from bottle to billboard.',
      fr: 'Lettrage expressif sur mesure, architecture visuelle rouge et blanc dynamique et exécution 360° cohérente.',
    },
    kpis: [
      { value: 360, suffix: '°', label: { en: 'Integrated 360° campaign', fr: 'Campagne intégrée 360°' }, barPercent: 100 },
      { value: 100, suffix: '%', label: { en: 'Custom lettering & craft', fr: 'Lettrage sur mesure' }, barPercent: 96 },
    ],
    deliverables: [
      { en: 'Custom Grinta Identity & Lettering', fr: 'Identité & Lettrage Grinta' },
      { en: 'OOH, Retail, Packaging & Digital Rollout', fr: 'Déploiement Affichage, PLV & Digital' },
    ],
    role: { en: 'Head of Design / Art Director', fr: 'Head of Design / Directeur Artistique' },
    tools: ['Art Direction', 'Typography', 'Photoshop', 'Illustrator'],
    heroImage: '/images/marquee/13-coca-cola-grinta.webp',
    galleryImages: ['/images/boards/coca-cola-grinta.webp'],
    featured: false,
    order: 21,
  },
  {
    id: 'coca-cola-euro-2012',
    slug: 'coca-cola-euro-2012',
    title: 'Coca-Cola — Euro 2012',
    client: 'The Coca-Cola Company · FP7 McCann',
    year: '2012',
    discipline: 'Campaigns',
    tagline: {
      en: 'Integrated football tournament campaign & promotional art direction',
      fr: 'Campagne intégrée Euro 2012 & direction artistique promotionnelle',
    },
    summary: {
      en: 'National UEFA Euro 2012 promotional campaign uniting OOH billboards, retail activations, and fan giveaways for Coca-Cola.',
      fr: 'Campagne promotionnelle nationale Euro 2012 alliant affichage, activations retail et dotations supporters pour Coca-Cola.',
    },
    overview: {
      en: 'Crafted energetic visual storytelling bringing stadium excitement to everyday retail and outdoor moments throughout the tournament.',
      fr: 'Direction artistique dynamique transposant l’effervescence des stades en affichage urbain et en point de vente.',
    },
    challenge: {
      en: 'Balancing Coca-Cola’s strict global UEFA sponsorship guidelines with local cultural warmth and immediacy.',
      fr: 'Allier les règles strictes de sponsoring mondial UEFA Coca-Cola avec une tonalité locale chaleureuse.',
    },
    approach: {
      en: 'Crisp photographic art direction, dynamic motion lines, and high-visibility promotional callouts.',
      fr: 'Direction photo précise, dynamisme graphique et hiérarchie promotionnelle immédiatement lisible.',
    },
    kpis: [
      { value: 2012, label: { en: 'UEFA Euro rollout', fr: 'Déploiement UEFA Euro' }, barPercent: 92 },
      { value: 360, suffix: '°', label: { en: 'OOH, Retail & Print', fr: 'Affichage, Retail & Print' }, barPercent: 95 },
    ],
    deliverables: [
      { en: 'Euro 2012 Campaign Key Visuals', fr: 'Key Visuals Campagne Euro 2012' },
      { en: 'Billboards, POS & Promotional Materials', fr: 'Affichages, PLV & Supports Promo' },
    ],
    role: { en: 'Art Director', fr: 'Directeur Artistique' },
    tools: ['Art Direction', 'Photoshop', 'Illustrator'],
    heroImage: '/images/marquee/15-coca-cola-euro-2012.webp',
    galleryImages: ['/images/boards/coca-cola-euro-2012-2.webp'],
    featured: false,
    order: 22,
  },
  {
    id: 'coca-cola-crazy-for-good',
    slug: 'coca-cola-crazy-for-good',
    title: 'Coca-Cola — Crazy for Good',
    client: 'The Coca-Cola Company · FP7 McCann',
    year: '2013',
    discipline: 'Campaigns',
    tagline: {
      en: 'Purpose-driven social impact & Ramadan generosity campaign',
      fr: 'Campagne d’impact social et de générosité « Crazy for Good »',
    },
    summary: {
      en: 'Human-centered campaign inspiring spontaneous acts of kindness through warm editorial art direction and social activations.',
      fr: 'Campagne humaine encourageant les gestes spontanés de générosité à travers une direction artistique chaleureuse et des activations sociales.',
    },
    overview: {
      en: 'Translated Coca-Cola’s global “Crazy for Good” spirit into locally resonant stories across billboards, print, and social channels.',
      fr: 'Adaptation locale de l’esprit « Crazy for Good » en récits authentiques déployés en affichage, print et digital.',
    },
    challenge: {
      en: 'Keeping an optimistic brand message genuine, emotional, and free of corporate cliché.',
      fr: 'Conserver un message optimiste sincère, émouvant et loin des clichés publicitaires.',
    },
    approach: {
      en: 'Authentic human portraiture, expressive hand-crafted typography, and clear emotional storytelling.',
      fr: 'Portraits humains authentiques, typographie expressive et narration émotionnelle directe.',
    },
    kpis: [
      { value: 100, suffix: '%', label: { en: 'Purpose-led storytelling', fr: 'Narration engagée' }, barPercent: 94 },
      { value: 360, suffix: '°', label: { en: 'OOH, Print & Social', fr: 'Affichage, Print & Social' }, barPercent: 90 },
    ],
    deliverables: [
      { en: 'Crazy for Good Key Visuals', fr: 'Key Visuals Crazy for Good' },
      { en: 'OOH & Social Activation Assets', fr: 'Supports Affichage & Social' },
    ],
    role: { en: 'Art Director', fr: 'Directeur Artistique' },
    tools: ['Art Direction', 'Typography', 'Photoshop', 'Illustrator'],
    heroImage: '/images/marquee/14-coca-cola-crazy-for-good.webp',
    galleryImages: ['/images/boards/coca-cola-crazy-for-good.webp'],
    featured: false,
    order: 23,
  },
  {
    id: 'mccafe',
    slug: 'mccafe',
    title: 'McCafé — McDonald’s',
    client: 'McDonald’s · FP7 McCann',
    year: '2015–2016',
    discipline: 'Campaigns',
    secondaryDisciplines: ['Branding'],
    tagline: {
      en: 'Playful illustrated art direction & custom lettering for McCafé',
      fr: 'Direction artistique illustrée & lettrage sur mesure pour McCafé',
    },
    summary: {
      en: 'Warm, tactile brand campaign combining editorial illustration, hand-crafted typography, and coffeehouse warmth for McCafé.',
      fr: 'Campagne chaleureuse combinant illustration éditoriale, lettrage artisanal et univers coffeehouse pour McCafé.',
    },
    overview: {
      en: 'Built a fresh, joyful visual language celebrating morning coffee rituals across in-store posters, OOH, and social media.',
      fr: 'Création d’un langage visuel frais et joyeux célébrant le rituel café du matin en restaurant, affichage et réseaux sociaux.',
    },
    challenge: {
      en: 'Elevating McCafé’s craft-coffee perception while keeping McDonald’s signature approachability.',
      fr: 'Valoriser la qualité artisanale de McCafé tout en gardant la proximité emblématique de McDonald’s.',
    },
    approach: {
      en: 'Rich espresso & golden tones, bespoke script lettering, and charming illustrated cup storytelling.',
      fr: 'Teintes espresso et dorées, lettrage script sur mesure et illustrations chaleureuses.',
    },
    kpis: [
      { value: 100, suffix: '%', label: { en: 'Bespoke illustration & type', fr: 'Illustration & typo sur mesure' }, barPercent: 98 },
      { value: 360, suffix: '°', label: { en: 'In-store, OOH & Social', fr: 'Restaurant, Affichage & Social' }, barPercent: 92 },
    ],
    deliverables: [
      { en: 'Illustrated Campaign Key Visuals', fr: 'Key Visuals Illustrés' },
      { en: 'Custom Script Typography & POS Rollout', fr: 'Typographie Script & Déploiement PLV' },
    ],
    role: { en: 'Head of Design / Art Director', fr: 'Head of Design / Directeur Artistique' },
    tools: ['Illustration', 'Typography', 'Photoshop', 'Illustrator'],
    heroImage: '/images/marquee/08-mccafe.webp',
    galleryImages: ['/images/boards/mccafe-macdonalds.webp'],
    featured: false,
    order: 24,
  },
  {
    id: 'orange-anniversaire',
    slug: 'orange-anniversaire',
    title: 'Orange — Anniversaire',
    client: 'Orange · FP7 McCann',
    year: '2014–2015',
    discipline: 'Campaigns',
    tagline: {
      en: 'Milestone anniversary 360° telecom celebration campaign',
      fr: 'Campagne anniversaire 360° célébrant les clients Orange',
    },
    summary: {
      en: 'Nationwide anniversary campaign celebrating Orange’s milestone with festive art direction across billboards, retail, and digital.',
      fr: 'Campagne anniversaire nationale célébrant Orange à travers une direction artistique festive en affichage, boutique et digital.',
    },
    overview: {
      en: 'Crafted celebratory key visuals and promotional architecture thanking millions of subscribers with memorable visual clarity.',
      fr: 'Conception de key visuals festifs et d’une architecture promotionnelle remerciant des millions d’abonnés avec clarté.',
    },
    challenge: {
      en: 'Making a high-volume telecom offer feel celebratory, distinctive, and effortless to grasp at roadside speed.',
      fr: 'Rendre une offre télécom massive festive, mémorable et lisible en un clin d’œil sur grand format.',
    },
    approach: {
      en: 'Bold Orange brand geometry, crisp typographic hierarchy, and joyous celebratory staging.',
      fr: 'Géométrie de marque Orange affirmée, hiérarchie typographique nette et mise en scène festive.',
    },
    kpis: [
      { value: 360, suffix: '°', label: { en: 'National OOH & Retail', fr: 'Affichage & Retail national' }, barPercent: 95 },
      { value: 100, suffix: '%', label: { en: 'Brand system compliance', fr: 'Respect charte Orange' }, barPercent: 100 },
    ],
    deliverables: [
      { en: 'Anniversary Campaign Key Visuals', fr: 'Key Visuals Campagne Anniversaire' },
      { en: 'OOH, Print, Retail & Digital Kit', fr: 'Kit Affichage, Print, Boutique & Digital' },
    ],
    role: { en: 'Head of Design / Art Director', fr: 'Head of Design / Directeur Artistique' },
    tools: ['Art Direction', 'Photoshop', 'Illustrator'],
    heroImage: '/images/marquee/17-orange-anniversaire.webp',
    galleryImages: ['/images/boards/orange-anniversaire-orange.webp'],
    featured: false,
    order: 25,
  },
  {
    id: 'orange-fidelite',
    slug: 'orange-fidelite',
    title: 'Orange — Fidélité',
    client: 'Orange · FP7 McCann',
    year: '2014–2015',
    discipline: 'Campaigns',
    tagline: {
      en: 'Customer loyalty & rewards program visual campaign',
      fr: 'Campagne visuelle du programme de fidélité & récompenses Orange',
    },
    summary: {
      en: 'Clear, upbeat campaign turning Orange’s loyalty points and subscriber perks into an engaging everyday reward story.',
      fr: 'Campagne limpide et positive transformant les points et avantages Orange en une promesse de récompense immédiate.',
    },
    overview: {
      en: 'Designed key visuals, print layouts, and retail communications making loyalty mechanics immediately intuitive.',
      fr: 'Création des key visuals, déclinaisons print et supports boutique rendant le programme fidélité immédiatement intuitif.',
    },
    challenge: {
      en: 'Simplifying multi-tier telecom loyalty mechanics into a single warm, unmistakable visual promise.',
      fr: 'Simplifier une mécanique de fidélité multi-paliers en une promesse visuelle chaleureuse et limpide.',
    },
    approach: {
      en: 'Clean visual metaphors, disciplined Orange grid structure, and focused reward messaging.',
      fr: 'Métaphores visuelles claires, grille Orange rigoureuse et messages récompense ciblés.',
    },
    kpis: [
      { value: 360, suffix: '°', label: { en: 'Multi-channel rollout', fr: 'Déploiement multi-canal' }, barPercent: 92 },
    ],
    deliverables: [
      { en: 'Loyalty Program Key Visuals', fr: 'Key Visuals Programme Fidélité' },
      { en: 'Retail & Digital Adaptations', fr: 'Déclinaisons Boutique & Digital' },
    ],
    role: { en: 'Head of Design / Art Director', fr: 'Head of Design / Directeur Artistique' },
    tools: ['Art Direction', 'Photoshop', 'Illustrator'],
    heroImage: '/images/marquee/19-orange-fidelite.webp',
    galleryImages: ['/images/boards/orange-orange-fidelite.webp'],
    featured: false,
    order: 26,
  },
  {
    id: 'orange-b2b',
    slug: 'orange-b2b',
    title: 'Orange — B2B Solutions',
    client: 'Orange Business · FP7 McCann',
    year: '2014–2015',
    discipline: 'Campaigns',
    secondaryDisciplines: ['Branding'],
    tagline: {
      en: 'Enterprise connectivity & B2B telecom communication system',
      fr: 'Campagne solutions entreprises & télécom B2B Orange',
    },
    summary: {
      en: 'Sharp, executive B2B visual campaign positioning Orange’s enterprise connectivity, mobility, and business fleet offers.',
      fr: 'Campagne B2B rigoureuse positionnant les offres connectivité, mobilité et flottes entreprises d’Orange.',
    },
    overview: {
      en: 'Crafted confident corporate art direction translating technical telecom offers into clear business productivity benefits.',
      fr: 'Direction artistique corporate traduisant des offres télécom techniques en bénéfices concrets pour les décideurs.',
    },
    challenge: {
      en: 'Differentiating B2B enterprise credibility while staying immediately recognizable within Orange’s consumer brand system.',
      fr: 'Affirmer une posture B2B crédible tout en restant immédiatement reconnaissable dans l’univers Orange.',
    },
    approach: {
      en: 'Structured dark-and-orange layouts, editorial business photography, and crisp value-first copy blocks.',
      fr: 'Mises en page noir et orange structurées, photographie business éditoriale et blocs de valeur directs.',
    },
    kpis: [
      { value: 100, suffix: '%', label: { en: 'B2B brand precision', fr: 'Précision marque B2B' }, barPercent: 95 },
    ],
    deliverables: [
      { en: 'Orange B2B Campaign System', fr: 'Système Campagne Orange B2B' },
      { en: 'Press, OOH & Corporate Collateral', fr: 'Presse, Affichage & Supports Corporate' },
    ],
    role: { en: 'Head of Design / Art Director', fr: 'Head of Design / Directeur Artistique' },
    tools: ['Art Direction', 'Editorial Design', 'Photoshop', 'Illustrator'],
    heroImage: '/images/marquee/20-orange-b2b.webp',
    galleryImages: ['/images/boards/orange-b2b.webp'],
    featured: false,
    order: 27,
  },
  {
    id: 'orange-500-millimes',
    slug: 'orange-500-millimes',
    title: 'Orange — 500 Millimes',
    client: 'Orange · FP7 McCann',
    year: '2014',
    discipline: 'Campaigns',
    tagline: {
      en: 'High-impact prepaid offer campaign with bold price storytelling',
      fr: 'Campagne offre prépayée percutante à forte lisibilité prix',
    },
    summary: {
      en: 'Direct, memorable prepaid launch campaign making Orange’s 500-millimes calling offer impossible to miss across street media.',
      fr: 'Campagne prépayée directe et mémorable rendant l’offre 500 millimes d’Orange immanquable sur tout le réseau urbain.',
    },
    overview: {
      en: 'Built punchy visual storytelling pairing playful everyday insight with unmistakable typographic price clarity.',
      fr: 'Narration visuelle percutante alliant clin d’œil du quotidien et clarté typographique immédiate du tarif.',
    },
    challenge: {
      en: 'Cutting through crowded telecom price wars with wit and instant brand recall.',
      fr: 'Émerger au milieu des offres tarifaires télécom avec esprit et mémorisation immédiate.',
    },
    approach: {
      en: 'Bold numeric focal point, expressive art direction, and clean OOH & retail hierarchy.',
      fr: 'Point focal chiffré audacieux, direction artistique expressive et hiérarchie affichage/PLV nette.',
    },
    kpis: [
      { value: 500, label: { en: 'Millimes focal offer', fr: 'Offre phare millimes' }, barPercent: 90 },
    ],
    deliverables: [
      { en: 'Prepaid Offer Key Visuals', fr: 'Key Visuals Offre Prépayée' },
      { en: 'OOH, Street & Retail Rollout', fr: 'Déploiement Affichage & PLV' },
    ],
    role: { en: 'Head of Design / Art Director', fr: 'Head of Design / Directeur Artistique' },
    tools: ['Art Direction', 'Photoshop', 'Illustrator'],
    heroImage: '/images/marquee/18-orange-500-millimes.webp',
    galleryImages: ['/images/boards/orange-orange-500-millimes.webp'],
    featured: false,
    order: 28,
  },
  {
    id: 'orange-yasmine',
    slug: 'orange-yasmine',
    title: 'Orange — Story’s Everywhere',
    client: 'Orange · FP7 McCann',
    year: '2015',
    discipline: 'Campaigns',
    secondaryDisciplines: ['Branding'],
    tagline: {
      en: '3D character universe showing everyday stories powered by Orange',
      fr: 'Univers de personnages 3D racontant le quotidien connecté avec Orange',
    },
    summary: {
      en: 'Character-driven brand storytelling world where every recurring 3D persona shares their own everyday story using Orange services.',
      fr: 'Univers narratif porté par une famille de personnages 3D, chacun racontant son propre usage quotidien des services Orange.',
    },
    overview: {
      en: 'Designed a cohesive, friendly character ecosystem spanning mobile data, 3G/4G keys, family plans, and digital touchpoints.',
      fr: 'Direction artistique d’un écosystème de personnages attachants décliné sur les offres data, clés 3G/4G, famille et digital.',
    },
    challenge: {
      en: 'Creating a recognizable, repeatable cast of characters that makes technical telecom services warm and relatable.',
      fr: 'Créer une galerie de personnages immédiatement reconnaissables qui humanise les services télécom.',
    },
    approach: {
      en: 'Charming stylized 3D character art direction, crisp white/orange staging, and modular narrative frames.',
      fr: 'Direction artistique 3D stylisée chaleureuse, fonds blancs/orange épurés et cadres narratifs modulaires.',
    },
    kpis: [
      { value: 100, suffix: '%', label: { en: 'Original character world', fr: 'Univers personnages original' }, barPercent: 96 },
    ],
    deliverables: [
      { en: '3D Character World Art Direction', fr: 'Direction Artistique Univers 3D' },
      { en: 'Multi-Service Storyline Rollout', fr: 'Déclinaisons Multi-Services' },
    ],
    role: { en: 'Head of Design / Art Director', fr: 'Head of Design / Directeur Artistique' },
    tools: ['Art Direction', '3D Direction', 'Photoshop', 'Illustrator'],
    heroImage: '/images/projects/orange-yasmine-hero.webp',
    galleryImages: ['/images/boards/orange-yasmine.webp'],
    featured: false,
    order: 29,
  },
  {
    id: 'fanta-mams',
    slug: 'fanta-mams',
    title: 'Fanta — Mam’s',
    client: 'The Coca-Cola Company · Fanta',
    year: '2014–2015',
    discipline: 'Campaigns',
    tagline: {
      en: 'Playful youth & family refreshment campaign for Fanta',
      fr: 'Campagne ludique jeunesse & famille pour Fanta Mam’s',
    },
    summary: {
      en: 'Colorful, irreverent campaign blending bold pop-art energy, humor, and Fanta’s signature citrus vibrancy across OOH and digital.',
      fr: 'Campagne colorée et décalée mêlant énergie pop, humour et fraîcheur Fanta en affichage et digital.',
    },
    overview: {
      en: 'Directed vibrant visual compositions and expressive copy lockups connecting Fanta’s playful voice with youth culture.',
      fr: 'Direction artistique vibrante et typographies expressives connectant l’esprit ludique de Fanta à la culture jeune.',
    },
    challenge: {
      en: 'Capturing Fanta’s unmistakable fun and spontaneity while keeping packaging and tagline crystal clear.',
      fr: 'Capturer la spontanéité de Fanta tout en gardant le pack et la signature immédiatement lisibles.',
    },
    approach: {
      en: 'Dynamic citrus splashes, high-saturation color play, and kinetic hand-drawn display accents.',
      fr: 'Éclats fruités dynamiques, palette saturée et accents typographiques nerveux.',
    },
    kpis: [
      { value: 360, suffix: '°', label: { en: 'OOH, Retail & Social', fr: 'Affichage, PLV & Social' }, barPercent: 92 },
    ],
    deliverables: [
      { en: 'Fanta Mam’s Key Visuals', fr: 'Key Visuals Fanta Mam’s' },
      { en: 'Outdoor, POS & Social Rollout', fr: 'Affichage, PLV & Social' },
    ],
    role: { en: 'Head of Design / Art Director', fr: 'Head of Design / Directeur Artistique' },
    tools: ['Art Direction', 'Photoshop', 'Illustrator'],
    heroImage: '/images/marquee/34-fanta-mams.webp',
    galleryImages: ['/images/boards/fanta-fanta-mam-s.webp'],
    featured: false,
    order: 30,
  },
  {
    id: 'fanta-fantiha',
    slug: 'fanta-fantiha',
    title: 'Fanta — Fantiha',
    client: 'The Coca-Cola Company · Fanta',
    year: '2015',
    discipline: 'Campaigns',
    tagline: {
      en: 'Vibrant local slang & pop-culture campaign for Fanta',
      fr: 'Campagne pop-culture & expression locale « Fantiha » pour Fanta',
    },
    summary: {
      en: 'Energetic youth activation turning the brand name into an upbeat local verb across billboards, packaging, and digital.',
      fr: 'Activation jeunesse énergique transformant le nom Fanta en verbe pop local sur affichage, packaging et digital.',
    },
    overview: {
      en: 'Created punchy custom display typography and bold visual compositions designed for high social shareability.',
      fr: 'Création d’une typographie display sur mesure et de compositions percutantes pensées pour la viralité.',
    },
    challenge: {
      en: 'Inventing a fresh visual hook that feels native to teen culture while respecting Fanta’s global guidelines.',
      fr: 'Inventer un code visuel naturel pour les jeunes tout en respectant la charte internationale Fanta.',
    },
    approach: {
      en: 'Playful graphic lettering, vivid orange/blue contrast, and kinetic product staging.',
      fr: 'Lettrage graphique ludique, contrastes orange/bleu vifs et mise en scène dynamique du produit.',
    },
    kpis: [
      { value: 100, suffix: '%', label: { en: 'Custom campaign identity', fr: 'Identité campagne sur mesure' }, barPercent: 95 },
    ],
    deliverables: [
      { en: 'Fantiha Identity & Key Visuals', fr: 'Identité & Key Visuals Fantiha' },
      { en: 'OOH & Digital Activation Kit', fr: 'Kit Affichage & Activation Digitale' },
    ],
    role: { en: 'Head of Design / Art Director', fr: 'Head of Design / Directeur Artistique' },
    tools: ['Art Direction', 'Typography', 'Photoshop', 'Illustrator'],
    heroImage: '/images/marquee/35-fanta-fantiha.webp',
    galleryImages: ['/images/boards/fanta-fantiha.webp'],
    featured: false,
    order: 31,
  },
  {
    id: 'tunisair',
    slug: 'tunisair',
    title: 'Tunisair',
    client: 'Tunisair · National Airline',
    year: '2012–2014',
    discipline: 'Branding',
    secondaryDisciplines: ['Campaigns'],
    tagline: {
      en: 'National airline brand communication & destination campaign',
      fr: 'Communication de marque & campagne destinations pour Tunisair',
    },
    summary: {
      en: 'Refined aviation brand communications highlighting international routes, hospitality, and national pride for Tunisair.',
      fr: 'Communication de marque aérienne mettant en valeur les destinations internationales, l’hospitalité et l’image nationale de Tunisair.',
    },
    overview: {
      en: 'Crafted clean editorial layouts and destination storytelling uniting Tunisair’s iconic gazelle emblem with modern travel elegance.',
      fr: 'Création de mises en page éditoriales épurées unissant l’emblème de la gazelle Tunisair à une élégance voyage contemporaine.',
    },
    challenge: {
      en: 'Refreshing a storied national airline’s visual voice with contemporary clarity and international polish.',
      fr: 'Moderniser l’expression visuelle d’une compagnie nationale historique avec une élégance internationale.',
    },
    approach: {
      en: 'Crisp photographic framing, generous negative space, and disciplined aviation typography.',
      fr: 'Cadrage photographique net, respiration éditoriale et typographie aéronautique maîtrisée.',
    },
    kpis: [
      { value: 100, suffix: '%', label: { en: 'Editorial brand craft', fr: 'Soin éditorial marque' }, barPercent: 94 },
    ],
    deliverables: [
      { en: 'Airline Brand & Route Key Visuals', fr: 'Key Visuals Marque & Destinations' },
      { en: 'Print, Airport & OOH Layouts', fr: 'Supports Print, Aéroport & Affichage' },
    ],
    role: { en: 'Art Director', fr: 'Directeur Artistique' },
    tools: ['Art Direction', 'Brand Design', 'Photoshop', 'Illustrator'],
    heroImage: '/images/marquee/37-tunisair.webp',
    galleryImages: ['/images/boards/tunisair-tunisair.webp'],
    featured: false,
    order: 32,
  },
  {
    id: 'landor-cheese',
    slug: 'landor-cheese',
    title: 'Land’or — Cheese',
    client: 'Land’or · FMCG',
    year: '2013–2015',
    discipline: 'Campaigns',
    secondaryDisciplines: ['Branding'],
    tagline: {
      en: 'Appetizing FMCG product art direction & family brand campaign',
      fr: 'Direction artistique gourmande & campagne famille Land’or',
    },
    summary: {
      en: 'Warm, appetite-appeal campaign showcasing Land’or’s flagship cheese range across billboards, print, and retail displays.',
      fr: 'Campagne gourmande mettant en lumière la gamme phare de fromages Land’or en affichage, print et point de vente.',
    },
    overview: {
      en: 'Directed food styling, lighting, and packaging-forward layouts designed to evoke authentic family kitchen warmth.',
      fr: 'Direction artistique culinaire, éclairages chaleureux et mises en scène pack pensées pour la table familiale.',
    },
    challenge: {
      en: 'Making everyday dairy staples feel irresistibly fresh, distinctive, and premium on crowded retail shelves.',
      fr: 'Rendre un produit laitier du quotidien irrésistiblement frais, distinctif et valorisant en rayon.',
    },
    approach: {
      en: 'Rich golden food photography, crisp pack-shot prominence, and friendly typographic storytelling.',
      fr: 'Photographie culinaire dorée, pack-shots mis en valeur et typographie accueillante.',
    },
    kpis: [
      { value: 360, suffix: '°', label: { en: 'OOH, Print & Retail', fr: 'Affichage, Print & PLV' }, barPercent: 90 },
    ],
    deliverables: [
      { en: 'Food-Styling & Pack Key Visuals', fr: 'Key Visuals Culinaire & Pack' },
      { en: 'Billboard & Retail Rollout', fr: 'Affichage & Supports PLV' },
    ],
    role: { en: 'Art Director', fr: 'Directeur Artistique' },
    tools: ['Art Direction', 'Food Styling Direction', 'Photoshop', 'Illustrator'],
    heroImage: '/images/marquee/25-landor-cheese.webp',
    galleryImages: ['/images/boards/landor-land-or-cheese.webp'],
    featured: false,
    order: 33,
  },
  {
    id: 'landor-tartoo',
    slug: 'landor-tartoo',
    title: 'Land’or — Tartoo',
    client: 'Land’or · Kids FMCG',
    year: '2014',
    discipline: 'Branding',
    secondaryDisciplines: ['Campaigns'],
    tagline: {
      en: '“Tartoo brings out the creative in you” — kids imagination brand campaign',
      fr: '« Tartoo réveille ta créativité » — campagne jeunesse & imagination',
    },
    summary: {
      en: 'Playful brand universe and campaign for Tartoo, a vitamin-rich kids cheese celebrating childhood imagination and creativity.',
      fr: 'Univers de marque ludique et campagne pour Tartoo, fromage enfant riche en vitamines célébrant l’imagination créative.',
    },
    overview: {
      en: 'Staged imaginative kids-room worlds where everyday furniture turns into playful adventures, connecting nutrition with creativity.',
      fr: 'Mise en scène d’univers d’enfants imaginatifs où la maison devient terrain d’aventure, reliant nutrition et créativité.',
    },
    challenge: {
      en: 'Winning both children’s delight and parents’ nutritional trust within a single charming campaign concept.',
      fr: 'Séduire à la fois l’imaginaire des enfants et la confiance nutritionnelle des parents dans un seul concept.',
    },
    approach: {
      en: 'Whimsical photographic staging, bold colorful Tartoo lettering, and clear vitamin-benefit framing.',
      fr: 'Mises en scène photo créatives, lettrage Tartoo coloré et mise en avant claire des bénéfices vitamines.',
    },
    kpis: [
      { value: 100, suffix: '%', label: { en: 'Concept-driven storytelling', fr: 'Concept créatif original' }, barPercent: 94 },
    ],
    deliverables: [
      { en: 'Tartoo Brand & Campaign Key Visuals', fr: 'Key Visuals Marque & Campagne Tartoo' },
      { en: 'OOH, Print & Pack-Shot Rollout', fr: 'Déclinaisons Affichage, Print & Pack' },
    ],
    role: { en: 'Art Director', fr: 'Directeur Artistique' },
    tools: ['Art Direction', 'Photo Direction', 'Photoshop', 'Illustrator'],
    heroImage: '/images/projects/landor-tartoo-hero.webp',
    galleryImages: ['/images/boards/landor-tartoo.webp'],
    featured: false,
    order: 34,
  },
  {
    id: 'activia',
    slug: 'activia',
    title: 'Activia — Danone',
    client: 'Danone · Activia',
    year: '2013–2014',
    discipline: 'Campaigns',
    tagline: {
      en: 'Wellness & daily vitality art direction for Activia',
      fr: 'Direction artistique bien-être & vitalité quotidienne pour Activia',
    },
    summary: {
      en: 'Fresh, serene brand campaign highlighting daily digestive wellness and natural vitality across OOH, print, and retail.',
      fr: 'Campagne fraîche et lumineuse valorisant le bien-être digestif et la vitalité quotidienne en affichage, print et PLV.',
    },
    overview: {
      en: 'Crafted clean emerald-and-white layouts pairing approachable lifestyle portraiture with Danone’s trusted global cues.',
      fr: 'Création de compositions vert émeraude et blanc alliant portraits lifestyle naturels et codes internationaux Danone.',
    },
    challenge: {
      en: 'Communicating functional health benefits with lightness, optimism, and unmistakable shelf presence.',
      fr: 'Communiquer un bénéfice santé fonctionnel avec légèreté, optimisme et impact immédiat.',
    },
    approach: {
      en: 'Bright natural lighting, iconic Activia green balance, and clean benefit callouts.',
      fr: 'Lumière naturelle fraîche, équilibre du vert emblématique Activia et messages bénéfices limpides.',
    },
    kpis: [
      { value: 360, suffix: '°', label: { en: 'OOH, Print & Retail', fr: 'Affichage, Print & PLV' }, barPercent: 90 },
    ],
    deliverables: [
      { en: 'Activia Wellness Key Visuals', fr: 'Key Visuals Bien-être Activia' },
      { en: 'Outdoor & Point-of-Sale Kit', fr: 'Kit Affichage & Point de Vente' },
    ],
    role: { en: 'Art Director', fr: 'Directeur Artistique' },
    tools: ['Art Direction', 'Photoshop', 'Illustrator'],
    heroImage: '/images/marquee/36-activia.webp',
    galleryImages: ['/images/boards/activia-activia.webp'],
    featured: false,
    order: 35,
  },
  {
    id: 'nana',
    slug: 'nana',
    title: 'Nana',
    client: 'Nana · Personal Care',
    year: '2013–2015',
    discipline: 'Campaigns',
    tagline: {
      en: 'Empowering, confident personal-care campaign & art direction',
      fr: 'Campagne engagée & direction artistique confiante pour Nana',
    },
    summary: {
      en: 'Fresh, unapologetically confident brand campaign celebrating freedom of movement and modern femininity across OOH and digital.',
      fr: 'Campagne fraîche et assumée célébrant la liberté de mouvement et la féminité moderne en affichage et digital.',
    },
    overview: {
      en: 'Developed bold pink-and-contrast visual compositions that break away from cautious category clichés with warmth and strength.',
      fr: 'Direction artistique audacieuse rompant avec les clichés prudents du secteur avec fraîcheur et assurance.',
    },
    challenge: {
      en: 'Speaking honestly and boldly to young women in a category traditionally dominated by overly timid visuals.',
      fr: 'Parler avec justesse et assurance aux femmes dans une catégorie souvent trop timide visuellement.',
    },
    approach: {
      en: 'Vibrant lifestyle photography, confident typographic framing, and crisp product clarity.',
      fr: 'Photographie lifestyle dynamique, cadrages typographiques affirmés et clarté produit.',
    },
    kpis: [
      { value: 360, suffix: '°', label: { en: 'OOH, Print & Digital', fr: 'Affichage, Print & Digital' }, barPercent: 92 },
    ],
    deliverables: [
      { en: 'Nana Brand Campaign Key Visuals', fr: 'Key Visuals Campagne Nana' },
      { en: 'Multi-Format Print & Social Rollout', fr: 'Déclinaisons Print & Social' },
    ],
    role: { en: 'Art Director', fr: 'Directeur Artistique' },
    tools: ['Art Direction', 'Photoshop', 'Illustrator'],
    heroImage: '/images/marquee/16-nana.webp',
    galleryImages: ['/images/boards/nana-nana.webp'],
    featured: false,
    order: 36,
  },
  {
    id: 'btk',
    slug: 'btk',
    title: 'BTK — Banque Tuniso-Koweïtienne',
    client: 'BTK · Banking & Finance',
    year: '2011–2013',
    discipline: 'Branding',
    secondaryDisciplines: ['Campaigns'],
    tagline: {
      en: 'Modern banking brand communications & retail product campaigns',
      fr: 'Communication bancaire moderne & campagnes produits BTK',
    },
    summary: {
      en: 'Clean, trustworthy financial brand campaigns translating banking services, cards, and savings offers into clear human stories.',
      fr: 'Campagnes bancaires claires et rassurantes traduisant cartes, financements et épargne en bénéfices concrets.',
    },
    overview: {
      en: 'Refreshed BTK’s retail banking communication across billboards, branch displays, press ads, and brochures.',
      fr: 'Modernisation de la communication bancaire BTK en affichage, agences, presse et brochures.',
    },
    challenge: {
      en: 'Making financial products approachable and modern while preserving institutional rigor and trust.',
      fr: 'Rendre les services financiers accessibles et modernes tout en préservant rigueur et confiance institutionnelle.',
    },
    approach: {
      en: 'Disciplined corporate grids, warm human photography, and high-legibility offer layouts.',
      fr: 'Grilles institutionnelles maîtrisées, photographie humaine chaleureuse et offres parfaitement hiérarchisées.',
    },
    kpis: [
      { value: 100, suffix: '%', label: { en: 'Banking brand clarity', fr: 'Clarté marque bancaire' }, barPercent: 92 },
    ],
    deliverables: [
      { en: 'Retail Banking Campaign Key Visuals', fr: 'Key Visuals Banque de Détail' },
      { en: 'Branch, Press & OOH Collateral', fr: 'Supports Agence, Presse & Affichage' },
    ],
    role: { en: 'Art Director', fr: 'Directeur Artistique' },
    tools: ['Art Direction', 'Corporate Branding', 'Photoshop', 'Illustrator'],
    heroImage: '/images/marquee/24-btk.webp',
    galleryImages: ['/images/boards/btk-btk.webp'],
    featured: false,
    order: 37,
  },
  {
    id: 'diari',
    slug: 'diari',
    title: 'Diari',
    client: 'Diari · Food & Heritage',
    year: '2013–2015',
    discipline: 'Campaigns',
    secondaryDisciplines: ['Branding'],
    tagline: {
      en: '“You hold a special place in our heart” — tribute to Tunisian women',
      fr: '« Vous avez une grande place dans nos cœurs » — hommage aux femmes tunisiennes',
    },
    summary: {
      en: 'Heartfelt heritage campaign celebrating the resilience, grace, and warmth of Tunisian women across generations.',
      fr: 'Campagne patrimoniale sincère célébrant la force, la générosité et le quotidien des femmes tunisiennes.',
    },
    overview: {
      en: 'Paired authentic, unretouched kitchen and family portraits with warm Arabic editorial typography celebrating everyday culinary heritage.',
      fr: 'Association de portraits sincères et chaleureux avec une typographie éditoriale arabe célébrant le patrimoine culinaire.',
    },
    challenge: {
      en: 'Creating genuine emotional resonance for an iconic heritage food brand without slipping into nostalgia cliché.',
      fr: 'Créer une émotion authentique pour une marque patrimoniale emblématique sans tomber dans le cliché.',
    },
    approach: {
      en: 'Intimate documentary-style portraiture, crisp red-and-cream brand harmony, and heartfelt copy lockups.',
      fr: 'Portraits intimes de style documentaire, harmonie rouge/crème de la marque et accroches sincères.',
    },
    kpis: [
      { value: 100, suffix: '%', label: { en: 'Authentic human storytelling', fr: 'Narration humaine authentique' }, barPercent: 96 },
    ],
    deliverables: [
      { en: 'Heritage Tribute Key Visuals', fr: 'Key Visuals Hommage Patrimoine' },
      { en: 'OOH, Print & Seasonal Rollout', fr: 'Affichage, Print & Campagne Saisonnière' },
    ],
    role: { en: 'Art Director', fr: 'Directeur Artistique' },
    tools: ['Art Direction', 'Photo Direction', 'Typography', 'Photoshop'],
    heroImage: '/images/projects/diari-hero.webp',
    galleryImages: ['/images/boards/diari-diari.webp'],
    featured: false,
    order: 38,
  },
  {
    id: 'javel-judy',
    slug: 'javel-judy',
    title: 'Javel Judy',
    client: 'Judy · Home Care FMCG',
    year: '2012–2014',
    discipline: 'Campaigns',
    tagline: {
      en: '“A cleanliness that turns your house into a happy place” — scented launch',
      fr: '« Une propreté qui transforme la maison en lieu heureux » — lancement parfumé',
    },
    summary: {
      en: 'Bright, family-first launch campaign introducing Judy’s scented household range across OOH, print, and social media.',
      fr: 'Campagne lumineuse et familiale présentant la gamme parfumée Javel Judy en affichage, print et réseaux sociaux.',
    },
    overview: {
      en: 'Reframed household cleaning around sunlit family living spaces, fresh lavender fragrance cues, and joyful everyday moments.',
      fr: 'Réinvention des codes d’entretien ménager autour d’intérieurs ensoleillés, de notes lavande fraîches et de moments en famille.',
    },
    challenge: {
      en: 'Bringing warmth and emotional freshness to a functional home-care category.',
      fr: 'Apporter chaleur émotionnelle et fraîcheur à une catégorie ménagère très fonctionnelle.',
    },
    approach: {
      en: 'Airy sunlit photography, luminous freshness cues, and unmistakable pack prominence.',
      fr: 'Photographie lumineuse et aérée, codes fraîcheur clairs et présence pack immédiate.',
    },
    kpis: [
      { value: 360, suffix: '°', label: { en: 'OOH, Retail & Social', fr: 'Affichage, PLV & Social' }, barPercent: 90 },
    ],
    deliverables: [
      { en: 'Product Launch Key Visuals', fr: 'Key Visuals Lancement Produit' },
      { en: 'Billboard, POS & Social Assets', fr: 'Affichage, PLV & Social' },
    ],
    role: { en: 'Art Director', fr: 'Directeur Artistique' },
    tools: ['Art Direction', 'Photoshop', 'Illustrator'],
    heroImage: '/images/projects/javel-judy-hero.webp',
    galleryImages: ['/images/boards/judy-javel-judy.webp'],
    featured: false,
    order: 39,
  },
  {
    id: 'choco-ping',
    slug: 'choco-ping',
    title: 'Choco Ping',
    client: 'Choco Ping · Confectionery',
    year: '2013–2014',
    discipline: 'Campaigns',
    secondaryDisciplines: ['Branding'],
    tagline: {
      en: 'Playful confectionery campaign & character-driven art direction',
      fr: 'Campagne confiserie ludique & direction artistique personnage',
    },
    summary: {
      en: 'Joyful, indulgent brand campaign celebrating Choco Ping’s chocolate treat with playful character staging and vivid color.',
      fr: 'Campagne gourmande et joyeuse célébrant Choco Ping à travers une mise en scène ludique et des couleurs vives.',
    },
    overview: {
      en: 'Built energetic outdoor, retail, and print visuals crafted to spark instant smiles and appetite appeal for kids and families.',
      fr: 'Conception de visuels affichage, PLV et print conçus pour susciter gourmandise et sourire immédiat.',
    },
    challenge: {
      en: 'Standing out in the competitive confectionery aisle with memorable character personality and rich chocolate appetite appeal.',
      fr: 'Se démarquer en rayon confiserie grâce à une forte personnalité et une gourmandise chocolat immédiate.',
    },
    approach: {
      en: 'Rich chocolate splash compositing, expressive mascot framing, and playful typographic energy.',
      fr: 'Compositions chocolat riches, mise en scène expressive de la mascotte et typographie ludique.',
    },
    kpis: [
      { value: 100, suffix: '%', label: { en: 'High-impact FMCG craft', fr: 'Direction artistique FMCG' }, barPercent: 92 },
    ],
    deliverables: [
      { en: 'Choco Ping Campaign Key Visuals', fr: 'Key Visuals Campagne Choco Ping' },
      { en: 'Retail POS & Outdoor Rollout', fr: 'PLV Retail & Affichage' },
    ],
    role: { en: 'Art Director', fr: 'Directeur Artistique' },
    tools: ['Art Direction', 'Photo Compositing', 'Photoshop', 'Illustrator'],
    heroImage: '/images/marquee/22-choco-ping.webp',
    galleryImages: ['/images/boards/chocoping-choco-ping.webp'],
    featured: false,
    order: 40,
  },
]

export const projects: Project[] = rawProjects.map((p) => ({
  ...p,
  heroImage: assetPath(p.heroImage),
  galleryImages: p.galleryImages.map(assetPath),
}))

export const featuredProjects = projects
  .filter((p) => p.featured)
  .sort((a, b) => a.order - b.order)

export const disciplineMeta: {
  key: Discipline | 'All'
  label: LocalizedText
}[] = [
  { key: 'All', label: { en: 'All Work', fr: 'Tous les projets' } },
  { key: 'Web', label: { en: 'Web', fr: 'Web' } },
  { key: 'Mobile', label: { en: 'Mobile', fr: 'Mobile' } },
  { key: 'SaaS', label: { en: 'SaaS', fr: 'SaaS' } },
  { key: 'API', label: { en: 'API & Systems', fr: 'API & Systèmes' } },
  { key: 'Branding', label: { en: 'Branding', fr: 'Branding' } },
  { key: 'Campaigns', label: { en: 'Broadcast & Campaigns', fr: 'Broadcast & Campagnes' } },
]

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}

export function matchesDiscipline(project: Project, filter: Discipline | 'All'): boolean {
  if (filter === 'All') return true
  if (project.discipline === filter) return true
  return Boolean(project.secondaryDisciplines?.includes(filter))
}
