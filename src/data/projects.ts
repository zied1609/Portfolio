import type { LocalizedText } from '@/lib/i18n'
import { assetPath } from '@/lib/assetPath'

export type Discipline = 'Web' | 'Mobile' | 'SaaS' | 'API' | 'Branding' | 'Campaigns'

export interface ProjectKpi {
  value: number
  prefix?: string
  suffix?: string
  decimals?: number
  label: LocalizedText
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

// 100% WebP assets — Digital Platforms first (Web, Mobile, SaaS, API & Systems),
// followed by Brand Systems and Broadcast / Global Campaign Archives.
const rawProjects: Project[] = [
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
      { value: 3.5, decimals: 1, suffix: 'M+', label: { en: 'Annual users', fr: 'Utilisateurs / an' }, barPercent: 95 },
      { value: 60, prefix: '-', suffix: '%', label: { en: 'Dev time saved', fr: 'Temps de dev' }, barPercent: 86 },
      { value: 25, prefix: 'Law ', label: { en: 'Quebec privacy', fr: 'Conformité QC' }, barPercent: 100 },
      { value: 100, suffix: '%', label: { en: 'Human checkpoints', fr: 'Contrôle humain' }, barPercent: 100 },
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
      { value: 360, suffix: '°', label: { en: 'Peer feedback loop', fr: 'Boucle 360°' }, barPercent: 92 },
      { value: 4, suffix: '+', label: { en: 'Role permission tiers', fr: 'Niveaux de rôles' }, barPercent: 80 },
      { value: 100, suffix: '%', label: { en: 'Modular SaaS tokens', fr: 'Tokens SaaS' }, barPercent: 100 },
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
      { value: 2, suffix: '×', label: { en: 'Desktop & Mobile UX', fr: 'UX Desktop & Mobile' }, barPercent: 85 },
      { value: 12, suffix: '+', label: { en: 'Marque directories', fr: 'Constructeurs clés' }, barPercent: 78 },
      { value: 100, suffix: '%', label: { en: 'Brand + Web system', fr: 'Système Marque + Web' }, barPercent: 100 },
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
      { value: 4, label: { en: 'Platforms (iOS/Android/Web/TV)', fr: 'Plateformes (iOS/Android/Web/TV)' }, barPercent: 100 },
      { value: 2, label: { en: 'LTR & RTL native', fr: 'LTR & RTL natif' }, barPercent: 90 },
      { value: 0, prefix: '0→1', suffix: '', label: { en: 'Built from scratch', fr: 'Lancé de zéro' }, barPercent: 95 },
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
      { value: 2, label: { en: 'iOS & Android platforms', fr: 'Plateformes iOS & Android' }, barPercent: 90 },
      { value: 24, suffix: '/7', label: { en: 'Live sports & VOD', fr: 'Direct sport & VOD' }, barPercent: 100 },
      { value: 100, suffix: '%', label: { en: 'Brand alignment', fr: 'Cohérence marque' }, barPercent: 100 },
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
      { value: 14, suffix: 'k px', label: { en: 'Full brand book board', fr: 'Planche brand book' }, barPercent: 95 },
      { value: 4, label: { en: 'Screen ecosystems', fr: 'Écosystèmes écrans' }, barPercent: 90 },
      { value: 100, suffix: '%', label: { en: '0→1 identity system', fr: 'Identité créée de zéro' }, barPercent: 100 },
    ],
    deliverables: [
      { en: 'Logo System & Brand Architecture', fr: 'Logotype & Architecture de Marque' },
      { en: 'Color, Type & Motion Guidelines', fr: 'Charte Couleurs, Typo & Motion' },
      { en: 'Full Master Brand Book Board', fr: 'Planche Brand Book Complète' },
    ],
    role: { en: 'Senior Creative & Brand Designer', fr: 'Senior Creative & Brand Designer' },
    tools: ['Illustrator', 'Photoshop', 'After Effects', 'Figma'],
    heroImage: '/images/projects/tod-branding-hero.webp',
    galleryImages: [
      '/images/boards/tod-tod-branding.webp',
      '/images/boards/tod-tod-campaign.webp',
    ],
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
      { value: 22, label: { en: 'Designed UX screens', fr: 'Écrans UX conçus' }, barPercent: 88 },
      { value: 2, label: { en: 'Synchronized Map + List', fr: 'Vue Carte + Liste' }, barPercent: 90 },
      { value: 100, suffix: '%', label: { en: 'End-to-end UX process', fr: 'Processus UX complet' }, barPercent: 100 },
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
      { value: 21, label: { en: 'Case study screens', fr: 'Écrans d’étude de cas' }, barPercent: 86 },
      { value: 5, label: { en: 'Core hiring flows', fr: 'Parcours recrutement' }, barPercent: 85 },
      { value: 100, suffix: '%', label: { en: 'Research-backed UX', fr: 'UX guidé recherche' }, barPercent: 100 },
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
      { value: 22, label: { en: 'Mobile screens & flows', fr: 'Écrans & flux mobiles' }, barPercent: 88 },
      { value: 3, label: { en: 'Taps to checkout', fr: 'Étapes vers paiement' }, barPercent: 92 },
      { value: 100, suffix: '%', label: { en: 'Usability tested', fr: 'Testé utilisateurs' }, barPercent: 100 },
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
      { value: 24, suffix: '/7', label: { en: 'Live news broadcast', fr: 'Diffusion continue' }, barPercent: 100 },
      { value: 3, label: { en: 'Languages (AR/EN/FR)', fr: 'Langues (AR/EN/FR)' }, barPercent: 90 },
      { value: 100, suffix: '%', label: { en: 'Vizrt real-time specs', fr: 'Specs temps réel Vizrt' }, barPercent: 100 },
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
  {
    id: 'bein-brand-architecture',
    slug: 'bein-brand-architecture',
    title: 'beIN — Channel Identity & Logothèque',
    client: 'beIN MEDIA GROUP',
    year: '2017–2022',
    discipline: 'Branding',
    tagline: {
      en: 'Multi-channel logo architecture & interface identity system',
      fr: 'Architecture de logos multi-chaînes & identité d’interface',
    },
    summary: {
      en: 'Rebuilt channel logos, brand architecture, and interface identities across beIN SPORTS, SERIES, and GOURMET.',
      fr: 'Refonte de la logothèque, architecture de marque et interfaces pour beIN SPORTS, SERIES et GOURMET.',
    },
    overview: {
      en: 'Brand custodian for beIN Media Group—unifying dozens of sports and entertainment channels under one coherent visual architecture.',
      fr: 'Gardien de la marque beIN Media Group — unification des chaînes sport et divertissement sous un même système.',
    },
    challenge: {
      en: 'Differentiating distinct genres (sports, cinema, drama, gourmet) while preserving unmistakable parent-brand unity.',
      fr: 'Différencier chaque univers tout en maintenant une cohérence immédiate avec la marque mère.',
    },
    approach: {
      en: 'Modular logo grid, disciplined typographic lockups, and color-coded channel identities.',
      fr: 'Grille logotypique modulaire, verrouillages typographiques et codes couleurs par chaîne.',
    },
    kpis: [
      { value: 2017, label: { en: 'Global brand relaunch', fr: 'Relancement global' }, barPercent: 95 },
      { value: 2, label: { en: 'Full master boards', fr: 'Planches maîtresses' }, barPercent: 90 },
      { value: 100, suffix: '%', label: { en: 'Ecosystem unity', fr: 'Cohérence écosystème' }, barPercent: 100 },
    ],
    deliverables: [
      { en: 'Unified Channel Logothèque', fr: 'Logothèque Unifiée' },
      { en: 'beIN SERIES & GOURMET Identities', fr: 'Identités beIN SERIES & GOURMET' },
      { en: 'Both Full Presentation Boards', fr: 'Les 2 Planches Complètes' },
    ],
    role: { en: 'Senior Brand & Interface Designer', fr: 'Senior Brand & Interface Designer' },
    tools: ['Illustrator', 'Photoshop', 'Brand Guidelines'],
    heroImage: '/images/projects/bein-logotheque-hero.webp',
    galleryImages: [
      '/images/boards/bein-branding-logotheque.webp',
      '/images/boards/bein-channel-identity.webp',
    ],
    featured: false,
    order: 11,
  },
  {
    id: 'bein-world-cup-broadcast',
    slug: 'bein-world-cup-broadcast',
    title: 'beIN — FIFA World Cup & On-Air Broadcast',
    client: 'beIN MEDIA GROUP · Doha',
    year: '2017–2022',
    discipline: 'Campaigns',
    secondaryDisciplines: ['Branding'],
    tagline: {
      en: 'FIFA World Cup broadcast identity, AFCON, On-Air graphics & major events',
      fr: 'Identité broadcast Coupe du Monde FIFA, CAN, habillage antenne & grands événements',
    },
    summary: {
      en: 'High-impact broadcast identities, on-air graphics packages, and global sports event campaigns reaching hundreds of millions of viewers.',
      fr: 'Identités broadcast, habillages antenne et campagnes sportives mondiales touchant des centaines de millions de spectateurs.',
    },
    overview: {
      en: 'Led creative direction and visual systems across FIFA World Cup, AFCON, UEFA Champions League, Premier League, and seasonal beIN broadcast events.',
      fr: 'Direction créative et systèmes visuels pour la Coupe du Monde FIFA, la CAN, l’UEFA Champions League et les temps forts antenne beIN.',
    },
    challenge: {
      en: 'Delivering unmistakable broadcast energy across live TV, digital, and social for the world’s largest sports audiences.',
      fr: 'Offrir une énergie broadcast immédiate sur TV, digital et social pour les plus grandes audiences sportives.',
    },
    approach: {
      en: 'Cohesive key visuals, modular on-air graphic kits, and multi-market event poster systems.',
      fr: 'Key visuals fédérateurs, kits graphiques antenne modulaires et déclinaisons événementielles multi-marchés.',
    },
    kpis: [
      { value: 100, suffix: 'M+', label: { en: 'Broadcast audience', fr: 'Audience broadcast' }, barPercent: 100 },
      { value: 6, label: { en: 'Full WebP master boards', fr: 'Planches maîtresses WebP' }, barPercent: 95 },
      { value: 8, suffix: ' yrs', label: { en: 'beIN Doha tenure', fr: 'Années chez beIN Doha' }, barPercent: 92 },
    ],
    deliverables: [
      { en: 'FIFA World Cup Broadcast Visual System', fr: 'Système Visuel Coupe du Monde FIFA' },
      { en: 'On-Air Graphics & Main Event Posters', fr: 'Habillage Antenne & Affiches Événements' },
      { en: 'AFCON, Summer & Ramadan Campaigns', fr: 'Campagnes CAN, Été & Ramadan' },
    ],
    role: { en: 'Senior Creative Designer', fr: 'Senior Creative Designer' },
    tools: ['Photoshop', 'Illustrator', 'After Effects', 'Broadcast Design'],
    heroImage: '/images/marquee/30-bein-fifa-world-cup-russia-2018.webp',
    galleryImages: [
      '/images/boards/bein-world-cup-russia-2018.webp',
      '/images/boards/bein-on-air-graphics.webp',
      '/images/boards/bein-social-media-and-on-air-posters.webp',
      '/images/boards/bein-afcon-2017-campaign.webp',
      '/images/boards/bein-summer-campaign.webp',
      '/images/boards/bein-ramadan-campaigns.webp',
    ],
    featured: false,
    order: 12,
  },
  {
    id: 'tod-beckham-launch',
    slug: 'tod-beckham-launch',
    title: 'TOD × David Beckham — Launch Campaign',
    client: 'beIN MEDIA GROUP · TOD',
    year: '2022',
    discipline: 'Campaigns',
    secondaryDisciplines: ['Branding'],
    tagline: {
      en: 'Global streaming launch campaign featuring David Beckham',
      fr: 'Campagne de lancement mondiale avec David Beckham',
    },
    summary: {
      en: 'Flagship launch campaign visuals and 360° art direction introducing TOD across MENA sports and entertainment markets.',
      fr: 'Visuels de lancement et direction artistique 360° introduisant TOD sur les marchés sport et divertissement MENA.',
    },
    overview: {
      en: 'Translated TOD’s brand identity into a bold, celebrity-led launch campaign spanning OOH, digital, and in-app hero placements.',
      fr: 'Traduction de l’identité TOD en une campagne de lancement internationale déployée en affichage, digital et in-app.',
    },
    challenge: {
      en: 'Establishing instant regional recognition for a brand-new OTT platform ahead of World Cup 2022.',
      fr: 'Installer une notoriété immédiate pour une nouvelle plateforme OTT avant la Coupe du Monde 2022.',
    },
    approach: {
      en: 'High-contrast photography direction locked tightly to TOD’s geometric wordmark and yellow/obsidian visual codes.',
      fr: 'Direction photo à fort contraste ancrée dans le logotype TOD et ses codes jaune/obsidienne.',
    },
    kpis: [
      { value: 15, suffix: '+', label: { en: 'MENA launch markets', fr: 'Marchés MENA' }, barPercent: 92 },
      { value: 360, suffix: '°', label: { en: 'OOH, Digital & In-App', fr: 'Affichage, Digital & App' }, barPercent: 95 },
      { value: 2, label: { en: 'Full campaign boards', fr: 'Planches campagne' }, barPercent: 85 },
    ],
    deliverables: [
      { en: 'TOD × David Beckham Key Visuals', fr: 'Key Visuals TOD × David Beckham' },
      { en: '360° Digital & OOH Launch Kit', fr: 'Kit de Lancement 360° Digital & OOH' },
    ],
    role: { en: 'Senior Creative Designer', fr: 'Senior Creative Designer' },
    tools: ['Photoshop', 'Illustrator', 'Art Direction'],
    heroImage: '/images/marquee/12-tod-featuring-david-beckham.webp',
    galleryImages: [
      '/images/boards/tod-tod-beckham.webp',
      '/images/boards/tod-tod-campaign.webp',
    ],
    featured: false,
    order: 13,
  },
  {
    id: 'global-brands-archive',
    slug: 'global-brands-archive',
    title: 'Global Brands — 360° Art Direction Archive',
    client: 'FP7 McCann · Huge Advertising',
    year: '2009–2016',
    discipline: 'Campaigns',
    secondaryDisciplines: ['Branding'],
    tagline: {
      en: 'Award-winning brand campaigns: Coca-Cola, Orange, McCafé, Fanta & regional icons',
      fr: 'Campagnes primées : Coca-Cola, Orange, McCafé, Fanta & marques majeures',
    },
    summary: {
      en: '20 full-resolution WebP presentation boards from Head of Design & Art Director years—winner of Dubai Lynx & 16× Pros d’Or.',
      fr: '20 planches complètes haute résolution WebP issues des années Head of Design & DA — Dubai Lynx & 16× Pros d’Or.',
    },
    overview: {
      en: 'Integrated 360° campaigns, custom typography, and brand storytelling crafted for Coca-Cola, Orange, McCafé, Fanta, Tunisair, Land’or, Activia, Nana, and BTK.',
      fr: 'Campagnes 360°, typographie sur mesure et direction artistique pour Coca-Cola, Orange, McCafé, Fanta, Tunisair, Land’or, Activia, Nana et BTK.',
    },
    challenge: {
      en: 'Directing multi-brand creative teams across FMCG, telecom, aviation, and banking under tight launch schedules.',
      fr: 'Diriger des équipes créatives sur des comptes FMCG, télécom, aviation et banque avec des délais exigeants.',
    },
    approach: {
      en: 'Concept-driven visual craft, custom lettering, and cohesive multi-channel execution that earned 17 industry awards.',
      fr: 'Direction artistique conceptuelle, lettrage sur mesure et exécution multi-canal récompensée par 17 prix.',
    },
    kpis: [
      { value: 17, label: { en: 'Dubai Lynx + 16× Pros d’Or', fr: 'Dubai Lynx + 16× Pros d’Or' }, barPercent: 100 },
      { value: 20, label: { en: 'Full WebP boards', fr: 'Planches WebP complètes' }, barPercent: 96 },
      { value: 12, label: { en: 'Major brands', fr: 'Grandes marques' }, barPercent: 90 },
    ],
    deliverables: [
      { en: 'Coca-Cola (Grinta, Euro 2012, Crazy for Good)', fr: 'Coca-Cola (Grinta, Euro 2012, Crazy for Good)' },
      { en: 'Orange (5 Integrated Campaigns) & McCafé', fr: 'Orange (5 Campagnes) & McCafé' },
      { en: 'Fanta, Tunisair, Land’or, Activia, Nana & BTK', fr: 'Fanta, Tunisair, Land’or, Activia, Nana & BTK' },
    ],
    role: { en: 'Head of Design / Art Director', fr: 'Head of Design / Directeur Artistique' },
    tools: ['Art Direction', 'Typography', 'Photoshop', 'Illustrator'],
    heroImage: '/images/marquee/08-mccafe.webp',
    galleryImages: [
      '/images/boards/coca-cola-grinta.webp',
      '/images/boards/coca-cola-euro-2012-2.webp',
      '/images/boards/coca-cola-crazy-for-good.webp',
      '/images/boards/mccafe-macdonalds.webp',
      '/images/boards/orange-anniversaire-orange.webp',
      '/images/boards/orange-orange-fidelite.webp',
      '/images/boards/orange-b2b.webp',
      '/images/boards/orange-orange-500-millimes.webp',
      '/images/boards/orange-yasmine.webp',
      '/images/boards/fanta-fanta-mam-s.webp',
      '/images/boards/fanta-fantiha.webp',
      '/images/boards/tunisair-tunisair.webp',
      '/images/boards/landor-land-or-cheese.webp',
      '/images/boards/landor-tartoo.webp',
      '/images/boards/activia-activia.webp',
      '/images/boards/nana-nana.webp',
      '/images/boards/btk-btk.webp',
      '/images/boards/diari-diari.webp',
      '/images/boards/judy-javel-judy.webp',
      '/images/boards/chocoping-choco-ping.webp',
    ],
    featured: false,
    order: 14,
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
