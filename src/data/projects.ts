import type { LocalizedText } from '@/lib/i18n'
import { assetPath } from '@/lib/assetPath'

export type Discipline = 'Web' | 'Mobile' | 'SaaS' | 'API' | 'Branding'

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

// Strictly curated from ziedbelghith.myportfolio.com & CV:
// ONLY Web, Mobile, SaaS, API/Design Systems, and Branding.
// Pure advertising / print / social campaigns excluded per brief.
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
      en: 'Healthcare platform redesign & regulated AI assistant for 3.5M+ annual users',
      fr: 'Refonte plateforme santé & assistant IA réglementé pour 3,5 M+ utilisateurs/an',
    },
    summary: {
      en: 'Modernizing Quebec’s leading healthcare access platform from a legacy non-mobile site into an accessible, mobile-first product with conversational AI triage (bonsAi) built under Quebec Law 25.',
      fr: 'Modernisation de la plateforme santé phare du Québec : passage d’un site legacy non adaptatif à une expérience mobile-first accessible intégrant l’assistant IA bonsAi sous conformité Loi 25.',
    },
    overview: {
      en: 'Bonjour-santé.ca serves more than 3.5 million users every year across Québec. Working inside Tootelo Innovation Inc., I redesigned the core patient journey, established a scalable component system, and designed the end-to-end UX/UI of bonsAi—a conversational AI assistant operating on regulated clinical paths with human-in-the-loop checkpoints.',
      fr: 'Bonjour-santé.ca accompagne plus de 3,5 millions d’utilisateurs chaque année au Québec. Chez Tootelo Innovation Inc., j’ai repensé le parcours patient complet, structuré un design system évolutif et conçu l’UX/UI de bout en bout de bonsAi — un assistant IA conversationnel opérant sur des parcours cliniques encadrés avec points de contrôle humains.',
    },
    challenge: {
      en: 'Replacing a legacy, non-mobile-friendly healthcare experience while handling complex medical appointment logic, strict personal-data privacy under Quebec Law 25, and sensitive clinical escalation flows where a confusing screen creates real risk.',
      fr: 'Remplacer un produit legacy non adapté au mobile tout en gérant une logique complexe de rendez-vous médicaux, la confidentialité stricte sous la Loi 25 du Québec et des parcours cliniques sensibles où chaque écran mal conçu crée un risque réel.',
    },
    approach: {
      en: 'Started with PostHog, Microsoft Clarity, and Power BI telemetry to diagnose silent churn and drop-offs before Figma. Encoded the design system and tokens into Claude Code skills and prototyped directly inside the real GitHub codebase so stakeholders validated live interactions ahead of engineering—cutting dev time by up to 60%.',
      fr: 'Analyse préalable via PostHog, Microsoft Clarity et Power BI pour repérer frictions et churn silencieux avant Figma. Encodage du design system et des tokens en skills Claude Code et prototypage direct dans le dépôt GitHub afin de valider des écrans réels avant le développement — réduisant le temps de dev jusqu’à 60 %.',
    },
    deliverables: [
      { en: 'Responsive Web Platform Redesign (3.5M+ annual users)', fr: 'Refonte Web Responsive (3,5 M+ utilisateurs/an)' },
      { en: 'bonsAi Conversational AI & Clinical Decision Trees', fr: 'IA Conversationnelle bonsAi & Arbres Cliniques' },
      { en: 'Human-in-the-Loop Escalation & Quebec Law 25 Flows', fr: 'Points de Contrôle Humains & Parcours Loi 25' },
      { en: 'Tokenized Design System & Prototype-First Code Handoff', fr: 'Design System par Tokens & Handoff Prototype-First' },
    ],
    role: { en: 'UX/UI Designer, Product & AI', fr: 'UX/UI Designer, Produit & IA' },
    tools: ['Figma', 'Claude Code', 'GitHub', 'Microsoft Clarity', 'PostHog', 'Power BI'],
    heroImage: '/images/projects/bonjour-sante-hero.jpg',
    galleryImages: ['/images/projects/bonjour-sante-1.jpg', '/images/projects/bonjour-sante-2.jpg'],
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
      en: '360° peer feedback & multi-role HR analytics SaaS platform',
      fr: 'Plateforme SaaS RH d’évaluation 360° & tableaux de bord multi-rôles',
    },
    summary: {
      en: 'A clean, calm HR SaaS platform turning continuous peer feedback, team sentiment metrics, and multi-role permissions into clear, actionable dashboards.',
      fr: 'Une plateforme SaaS RH claire qui transforme les évaluations continues entre pairs, les indicateurs de climat d’équipe et les permissions multirôles en tableaux de bord lisibles et actionnables.',
    },
    overview: {
      en: 'Bloop360 helps organizations measure collaboration, kindness, and team health through lightweight 360° peer evaluations. I designed the product UI, dashboard data visualizations, peer-feedback flows, and visual brand language so dense HR analytics feel effortless to read for both employees and executives.',
      fr: 'Bloop360 aide les organisations à mesurer la collaboration et la santé d’équipe via des évaluations 360° continues. J’ai conçu l’interface produit, les visualisations de données, les parcours d’évaluation entre pairs et l’identité visuelle afin que des données RH denses restent limpides pour les employés comme pour les gestionnaires.',
    },
    challenge: {
      en: 'Balancing rich longitudinal analytics (peer trends, recommendation indices, anonymous feedback threads) with multi-role visibility rules—keeping cognitive load low so employees actually complete evaluations.',
      fr: 'Équilibrer des analytiques riches (tendances par pairs, indices de recommandation, commentaires anonymes) et des règles de visibilité multirôles — tout en gardant la complexité dans le système et non à l’écran.',
    },
    approach: {
      en: 'Structured a modular SaaS grid separating self-assessment, team averages, and trend charts into scannable cards with calm color coding, progressive disclosure for feedback drawers, and reusable chart components.',
      fr: 'Architecture SaaS modulaire séparant auto-évaluations, moyennes d’équipe et courbes d’évolution dans des cartes lisibles, avec une hiérarchie chromatique posée et des composants de graphiques réutilisables.',
    },
    deliverables: [
      { en: 'Multi-Role HR Dashboards & Data Visualization', fr: 'Tableaux de Bord RH Multirôles & Data Viz' },
      { en: '360° Peer & Anonymous Feedback Flows', fr: 'Parcours d’Évaluation 360° & Feedback Anonyme' },
      { en: 'SaaS Component Library & Brand Identity', fr: 'Bibliothèque de Composants SaaS & Identité' },
    ],
    role: { en: 'Lead Product Designer (SaaS)', fr: 'Lead Product Designer (SaaS)' },
    tools: ['Figma', 'Design Tokens', 'Claude Code', 'GitHub'],
    heroImage: '/images/projects/bloop360-hero.jpg',
    galleryImages: ['/images/projects/bloop360-1.jpg'],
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
      fr: 'Marketplace éditoriale dédiée aux voitures classiques et de collection',
    },
    summary: {
      en: 'Web platform and visual identity for a curated classic-car marketplace combining high-impact automotive photography with precision make/model discovery.',
      fr: 'Plateforme web et identité visuelle pour une marketplace automobile de collection alliant photographie éditoriale et recherche structurée par marque et modèle.',
    },
    overview: {
      en: 'Otokee connects enthusiasts and collectors looking to buy, sell, and discover classic cars. I crafted the brand mark and full responsive web experience—pairing gallery-grade photography with structured search filters, brand directories, and editorial storytelling.',
      fr: 'Otokee met en relation passionnés et collectionneurs pour acheter, vendre et découvrir des véhicules classiques. J’ai conçu la marque et l’expérience web responsive complète — associant photographie de galerie, filtres précis, répertoire des constructeurs et contenu éditorial.',
    },
    challenge: {
      en: 'Most automotive listing sites feel cluttered and transactional. Otokee needed the polish of a luxury editorial magazine without sacrificing fast multi-criteria filtering and seller onboarding.',
      fr: 'La plupart des portails automobiles sont surchargés et purement transactionnels. Otokee devait offrir la retenue d’un magazine éditorial haut de gamme sans sacrifier l’efficacité de la recherche multicritères.',
    },
    approach: {
      en: 'Built a crisp monochrome frame that lets automotive photography carry all the warmth and color, supported by a clean inline search bar, scannable marque index, and structured vehicle detail cards.',
      fr: 'Système monochrome épuré laissant la photographie automobile porter la couleur et l’émotion, soutenu par une barre de recherche directe, un index des marques clair et des fiches véhicules structurées.',
    },
    deliverables: [
      { en: 'Responsive Marketplace UX/UI (Desktop & Mobile)', fr: 'UX/UI Marketplace Responsive (Desktop & Mobile)' },
      { en: 'Brand Wordmark & Editorial Design Language', fr: 'Logotype & Langage Visuel Éditorial' },
      { en: 'Search, Directory & Seller Listing Flows', fr: 'Parcours Recherche, Répertoire & Vendeurs' },
    ],
    role: { en: 'Senior Product Designer & Art Director', fr: 'Senior Product Designer & Directeur Artistique' },
    tools: ['Figma', 'Adobe Creative Cloud', 'Design Systems'],
    heroImage: '/images/projects/otokee-hero.jpg',
    galleryImages: ['/images/projects/otokee-1.jpg'],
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
      en: 'Cross-platform streaming UI & tokenized design system for OTT',
      fr: 'Interface streaming & design system multi-plateformes par tokens',
    },
    summary: {
      en: 'Unified visual architecture, reusable component library, and interactive streaming UI powering TOD across mobile, web, and connected screens.',
      fr: 'Architecture visuelle unifiée, bibliothèque de composants réutilisables et interface de streaming conçues de zéro pour TOD sur mobile, web et écrans connectés.',
    },
    overview: {
      en: 'Launched from zero inside beIN Media Group, TOD brings live sports, movies, series, and broadcast channels into a single OTT streaming platform. Following the brand identity, I architected the user interface and scalable design system so product teams could ship consistent experiences across platforms.',
      fr: 'Lancé de zéro au sein de beIN Media Group, TOD réunit sport en direct, films, séries et chaînes TV dans une même plateforme OTT. Dans la continuité de l’identité de marque, j’ai conçu l’interface utilisateur et le design system afin d’assurer la cohérence produit sur l’ensemble des supports.',
    },
    challenge: {
      en: 'Translating a brand-new streaming identity into a programmable component system capable of handling dense live-match schedules, VOD discovery, bilingual LTR/RTL layouts, and multiple screen ratios.',
      fr: 'Traduire une nouvelle identité streaming en un système de composants structuré capable de supporter les directs sportifs, les catalogues VOD, les mises en page LTR/RTL et plusieurs formats d’écran.',
    },
    approach: {
      en: 'Defined semantic design tokens (surface hierarchy, contrast tiers, spacing, typography scales) and modular cards for live sports, series, and featured content so engineering teams consume predictable, reusable building blocks.',
      fr: 'Définition de tokens sémantiques (hiérarchie de surfaces, contrastes, espacements, échelles typographiques) et de cartes modulaires pour le direct, les séries et la mise en avant éditoriale.',
    },
    deliverables: [
      { en: 'Cross-Platform UI Architecture (Mobile, Web, TV)', fr: 'Architecture UI Multi-Plateformes (Mobile, Web, TV)' },
      { en: 'Tokenized Component Library & Style Guide', fr: 'Bibliothèque de Composants par Tokens & Style Guide' },
      { en: 'Live Sports, VOD & Channel Discovery Patterns', fr: 'Patterns Sport en Direct, VOD & Chaînes' },
    ],
    role: { en: 'Senior Creative & UI Systems Designer', fr: 'Senior Creative & UI Systems Designer' },
    tools: ['Figma', 'Design Tokens', 'Adobe XD', 'Design Systems'],
    heroImage: '/images/projects/tod-ui-hero.jpg',
    galleryImages: ['/images/projects/tod-ui-1.jpg'],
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
      en: 'Mobile streaming experience for live sports, series & cinema',
      fr: 'Application mobile de streaming sport en direct, séries et cinéma',
    },
    summary: {
      en: 'Refreshed mobile UI for beIN CONNECT—organizing live sports broadcasts, multi-channel guides, and on-demand entertainment into an intuitive mobile experience.',
      fr: 'Refonte de l’interface mobile beIN CONNECT — structurant les directs sportifs, les grilles multi-chaînes et le catalogue à la demande en une expérience mobile intuitive.',
    },
    overview: {
      en: 'As UI Designer for beIN CONNECT—the mobile app platform for beIN SPORTS, Series, and Movies—I designed a cohesive interface that elevated usability and aligned the digital product closely with the refreshed beIN brand identity.',
      fr: 'En tant que UI Designer pour beIN CONNECT — la plateforme mobile de beIN SPORTS, Séries et Films — j’ai conçu une interface cohérente améliorant la lisibilité et alignant le produit numérique avec l’identité de marque beIN.',
    },
    challenge: {
      en: 'Serving live sports viewers who need instant access to ongoing matches alongside entertainment audiences browsing movies and series—all within constrained mobile viewports.',
      fr: 'Répondre à la fois aux fans de sport qui cherchent un accès instantané aux matchs en direct et aux spectateurs qui explorent films et séries sur écran mobile.',
    },
    approach: {
      en: 'Applied clear typographic hierarchy, focused dark entertainment surfaces, intuitive tab architecture, and high-contrast live indicators to streamline content discovery from launch to playback.',
      fr: 'Mise en place d’une hiérarchie typographique nette, de surfaces sombres adaptées au visionnage, d’une navigation claire par onglets et d’indicateurs de direct à fort contraste.',
    },
    deliverables: [
      { en: 'iOS & Android Interface Redesign', fr: 'Refonte Interface iOS & Android' },
      { en: 'Live Channel & Match Navigation Patterns', fr: 'Patterns de Navigation Direct & Matchs' },
      { en: 'Brand-Aligned Mobile Visual System', fr: 'Système Visuel Mobile Aligné à la Marque' },
    ],
    role: { en: 'UI Designer', fr: 'UI Designer' },
    tools: ['Figma', 'Adobe Creative Cloud', 'Prototyping'],
    heroImage: '/images/projects/bein-connect-hero.jpg',
    galleryImages: [],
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
      en: '0→1 brand universe, logo system & guidelines for a regional streaming launch',
      fr: 'Univers de marque 0→1, logotype et charte complète pour un lancement streaming',
    },
    summary: {
      en: 'Built the complete visual identity for TOD—logo, color architecture, typography system, and multi-platform style guide uniting sports, series, and live TV.',
      fr: 'Création complète de l’identité visuelle de TOD — logo, palette chromatique, système typographique et charte multi-plateformes unifiant sport, séries et TV en direct.',
    },
    overview: {
      en: 'For the launch of TOD, beIN’s streaming service aggregating Movies, Series, Sports, and Live channels, I designed the brand identity from the ground up: logo mark, color scheme, typography system, and comprehensive guidelines built to scale across app UI, digital campaigns, and broadcast touchpoints.',
      fr: 'Pour le lancement de TOD, le service de streaming de beIN réunissant Films, Séries, Sports et chaînes en direct, j’ai conçu l’identité de marque de zéro : logotype, palette, typographie et charte complète pensée pour l’application, le digital et l’antenne.',
    },
    challenge: {
      en: 'Positioning a new regional streaming brand to stand credibly beside global OTT leaders while flexing seamlessly between high-energy live sports and premium cinema.',
      fr: 'Positionner une nouvelle marque de streaming au niveau des leaders mondiaux tout en restant crédible aussi bien sur l’énergie du sport en direct que sur le cinéma et les séries.',
    },
    approach: {
      en: 'Created a bold geometric wordmark paired with a vibrant, high-contrast color architecture and disciplined typographic rules designed first for digital screens and motion.',
      fr: 'Création d’un logotype géométrique fort associé à une palette à fort contraste et des règles typographiques pensées d’abord pour les écrans numériques et le motion.',
    },
    deliverables: [
      { en: 'Brand Strategy & Geometric Logo System', fr: 'Stratégie Visuelle & Système Logotype' },
      { en: 'Color, Typography & Motion Guidelines', fr: 'Charte Couleurs, Typographie & Motion' },
      { en: 'Digital, Social & Product Brand Kit', fr: 'Kit de Marque Digital, Social & Produit' },
    ],
    role: { en: 'Senior Creative & Brand Designer', fr: 'Senior Creative & Brand Designer' },
    tools: ['Illustrator', 'Photoshop', 'After Effects', 'Figma'],
    heroImage: '/images/projects/tod-branding-hero.jpg',
    galleryImages: ['/images/projects/tod-branding-1.jpg'],
    featured: true,
    featuredSpan: 'half',
    order: 6,
  },
  {
    id: 'property-finder',
    slug: 'property-finder',
    title: 'Property Finder',
    client: 'Property Finder · Case Study',
    year: '2023',
    discipline: 'Web',
    tagline: {
      en: 'Property rental discovery, interactive map search & listing UX case study',
      fr: 'Étude de cas UX/UI : recherche immobilière, carte interactive et fiches de biens',
    },
    summary: {
      en: 'End-to-end web UX case study reimagining property rentals: streamlined multi-criteria filters, synchronized map exploration, and clear property detail hierarchy.',
      fr: 'Étude de cas web complète réinventant la location immobilière : filtres multicritères allégés, exploration cartographique synchronisée et fiches de biens structurées.',
    },
    overview: {
      en: 'A comprehensive UX/UI case study focused on simplifying the rental property search journey—from initial research and information architecture to wireframes, interactive map views, and polished listing pages.',
      fr: 'Une étude de cas UX/UI complète dédiée à la simplification de la recherche locative — de la recherche utilisateur et l’architecture d’information jusqu’aux wireframes, vues carte et pages de détail.',
    },
    challenge: {
      en: 'Property renters face dense filters, fragmented map/list switching, and inconsistent listing information that slows down comparison and agent contact.',
      fr: 'Les locataires font face à des filtres denses, une navigation carte/liste fragmentée et des fiches hétérogènes qui ralentissent la comparaison et la prise de contact.',
    },
    approach: {
      en: 'Mapped user journeys and simplified filter disclosure, paired a clean split map-and-listing layout with transparent pricing/amenity blocks, and unified visual hierarchy across desktop and mobile.',
      fr: 'Cartographie des parcours, dévoilement progressif des filtres, vue combinée carte/liste lisible et standardisation des blocs prix et commodités sur desktop et mobile.',
    },
    deliverables: [
      { en: 'UX Research, Personas & User Flows', fr: 'Recherche UX, Personas & Parcours' },
      { en: 'Interactive Map + Listing Search Architecture', fr: 'Architecture Recherche Carte + Liste' },
      { en: 'High-Fidelity Web UI & Responsive Screens', fr: 'UI Web Haute Fidélité & Écrans Responsives' },
    ],
    role: { en: 'Product Designer (UX/UI)', fr: 'Product Designer (UX/UI)' },
    tools: ['Figma', 'UX Research', 'Wireframing', 'Prototyping'],
    heroImage: '/images/projects/property-finder-hero.jpg',
    galleryImages: ['/images/projects/property-finder-1.jpg', '/images/projects/property-finder-2.jpg'],
    featured: false,
    order: 7,
  },
  {
    id: 'job-search-platform',
    slug: 'job-search-platform',
    title: 'Job Search Platform',
    client: 'HR Tech · Case Study',
    year: '2023',
    discipline: 'SaaS',
    secondaryDisciplines: ['Web'],
    tagline: {
      en: 'End-to-end UX/UI case study for a modern job discovery & hiring SaaS',
      fr: 'Étude de cas UX/UI complète pour une plateforme SaaS de recherche d’emploi',
    },
    summary: {
      en: 'Structured recruitment platform design spanning user research, candidate application tracking, transparent job matching, and responsive web workflows.',
      fr: 'Conception d’une plateforme de recrutement structurée couvrant recherche utilisateur, suivi de candidatures, matching lisible et parcours web responsives.',
    },
    overview: {
      en: 'Designed as a full end-to-end UX case study, this recruitment SaaS addresses the friction job seekers face across repetitive applications, unclear role requirements, and opaque status updates.',
      fr: 'Conçue comme une étude de cas UX de bout en bout, cette plateforme SaaS de recrutement répond aux frictions des candidats : candidatures répétitives, fiches floues et manque de visibilité sur l’avancement.',
    },
    challenge: {
      en: 'Reducing friction in high-anxiety job search flows while organizing complex role metadata, salary clarity, saved roles, and application status tracking.',
      fr: 'Réduire la friction dans un parcours de recherche d’emploi exigeant tout en structurant filtres avancés, transparence des offres et suivi clair des candidatures.',
    },
    approach: {
      en: 'Conducted structured UX research, defined personas and journey maps, iterated from low-fidelity wireframes to a clean high-contrast SaaS interface and reusable component kit.',
      fr: 'Recherche UX structurée, personas et parcours utilisateurs, puis itération des wireframes jusqu’à une interface SaaS claire à fort contraste et une librairie de composants.',
    },
    deliverables: [
      { en: 'End-to-End UX Research & Journey Mapping', fr: 'Recherche UX & Cartographie de Parcours' },
      { en: 'Wireframes, Information Architecture & Flows', fr: 'Wireframes, Architecture d’Information & Flux' },
      { en: 'High-Fidelity SaaS UI & Prototype', fr: 'UI SaaS Haute Fidélité & Prototype' },
    ],
    role: { en: 'UX/UI Product Designer', fr: 'UX/UI Product Designer' },
    tools: ['Figma', 'User Research', 'Prototyping', 'Design Systems'],
    heroImage: '/images/projects/job-search-hero.jpg',
    galleryImages: ['/images/projects/job-search-1.jpg', '/images/projects/job-search-2.jpg'],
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
      en: 'Mobile app UX/UI for frictionless restaurant ordering and checkout',
      fr: 'Application mobile UX/UI de commande et paiement rapide en restaurant',
    },
    summary: {
      en: 'Complete mobile product case study streamlining menu browsing, meal customization, cart management, and fast in-app payment.',
      fr: 'Étude de cas produit mobile complète fluidifiant la découverte du menu, la personnalisation des commandes, le panier et le paiement rapide intégré.',
    },
    overview: {
      en: 'A dedicated mobile UX/UI case study focused on cutting queue friction for fast-food customers—covering discovery research, user flows, wireframing, visual design, and usability-tested mobile checkout.',
      fr: 'Une étude de cas UX/UI mobile dédiée à réduire l’attente en restauration rapide — de la recherche initiale et des parcours jusqu’aux wireframes, au design visuel et aux tests d’utilisabilité du paiement.',
    },
    challenge: {
      en: 'Making multi-step meal customization (combos, extras, dietary preferences) fast enough to complete one-handed on mobile without checkout abandonment.',
      fr: 'Rendre la personnalisation de menus (combos, suppléments, préférences) assez rapide pour être complétée d’une main sur mobile sans abandon au paiement.',
    },
    approach: {
      en: 'Designed clear visual menu cards, progressive customization sheets, persistent order summary feedback, and a streamlined checkout flow validated through usability testing.',
      fr: 'Cartes de menus visuelles claires, feuilles de personnalisation progressives, récapitulatif persistant et tunnel de paiement épuré validé par tests utilisateurs.',
    },
    deliverables: [
      { en: 'Mobile UX Research & Usability Study', fr: 'Recherche UX Mobile & Tests d’Utilisabilité' },
      { en: 'Menu Customization & Checkout Flows', fr: 'Parcours Personnalisation & Paiement' },
      { en: 'High-Fidelity Mobile Prototype', fr: 'Prototype Mobile Haute Fidélité' },
    ],
    role: { en: 'Mobile UX/UI Designer', fr: 'Mobile UX/UI Designer' },
    tools: ['Figma', 'Mobile Prototyping', 'Usability Testing'],
    heroImage: '/images/projects/mobile-app-hero.jpg',
    galleryImages: ['/images/projects/mobile-app-1.jpg'],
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
      fr: 'Refonte d’identité de chaîne & système d’interface broadcast temps réel (Vizrt)',
    },
    summary: {
      en: 'Led branding and interface design for the beIN NEWS channel overhaul in close collaboration with the On-Air Graphics and Vizrt engineering teams.',
      fr: 'Direction du branding et de l’interface pour la refonte de la chaîne beIN NEWS en étroite collaboration avec les équipes On-Air Graphics et Vizrt.',
    },
    overview: {
      en: 'As Senior Designer on the beIN NEWS rebranding, I partnered with On-Air Graphics and Vizrt teams to deliver a crisp, authoritative visual identity and full broadcast interface system built for continuous 24/7 news delivery.',
      fr: 'En tant que Senior Designer sur la refonte de beIN NEWS, j’ai collaboré avec les équipes On-Air Graphics et Vizrt pour concevoir une identité visuelle rigoureuse et une interface d’antenne complète pensée pour l’information continue 24/7.',
    },
    challenge: {
      en: 'Designing real-time broadcast UI components—tickers, lower thirds, breaking news banners, and data layouts—that remain instantly legible across live video feeds.',
      fr: 'Concevoir des composants d’interface temps réel — bandeaux, synthés, alertes info et données — immédiatement lisibles par-dessus un flux vidéo en direct.',
    },
    approach: {
      en: 'Established a strict grid and contrast system engineered directly with Vizrt technical constraints in mind, uniting channel branding and live information clarity.',
      fr: 'Mise en place d’une grille rigoureuse et d’un système de contrastes pensé directement avec les contraintes techniques Vizrt, unifiant identité de chaîne et clarté éditoriale.',
    },
    deliverables: [
      { en: 'Channel Brand Identity & Visual System', fr: 'Identité de Chaîne & Système Visuel' },
      { en: 'Broadcast Interface & Lower-Thirds System', fr: 'Interface Broadcast & Système de Synthés' },
      { en: 'Vizrt Real-Time Graphics Specifications', fr: 'Spécifications Graphiques Temps Réel Vizrt' },
    ],
    role: { en: 'Senior Branding & Interface Designer', fr: 'Senior Branding & Interface Designer' },
    tools: ['Adobe Creative Cloud', 'After Effects', 'Vizrt Specs'],
    heroImage: '/images/projects/bein-news-hero.png',
    galleryImages: [],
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
      en: 'Multi-channel logo architecture & interface identity for Sports & Entertainment',
      fr: 'Architecture de logos multi-chaînes & identité d’interface Sport & Divertissement',
    },
    summary: {
      en: 'Rebuilt channel logos, brand architecture, and interface systems across beIN SPORTS, beIN SERIES, beIN GOURMET, and entertainment sub-brands.',
      fr: 'Refonte de la logothèque, de l’architecture de marque et des systèmes d’interface pour beIN SPORTS, beIN SERIES, beIN GOURMET et les chaînes de divertissement.',
    },
    overview: {
      en: 'As brand custodian for beIN Media Group and its sub-brands, I rebuilt the channel logothèque and designed cohesive interface identities across sports and entertainment channels—ensuring every sub-brand belonged unmistakably to one unified ecosystem.',
      fr: 'En tant que gardien de la marque beIN Media Group et de ses sous-marques, j’ai reconstruit la logothèque des chaînes et conçu les identités d’interface pour le sport et le divertissement — garantissant une cohérence immédiate sur tout l’écosystème.',
    },
    challenge: {
      en: 'Maintaining clear genre differentiation (live sports, prestige drama, lifestyle/gourmet, cinema) while enforcing one disciplined parent-brand architecture across dozens of channels.',
      fr: 'Différencier clairement chaque univers (sport en direct, séries, gastronomie, cinéma) tout en maintenant une architecture de marque mère cohérente sur des dizaines de chaînes.',
    },
    approach: {
      en: 'Created a modular logo grid, consistent typographic lockups, and distinct color-coded channel identities paired with social and broadcast brand guidelines.',
      fr: 'Création d’une grille logotypique modulaire, de verrouillages typographiques cohérents et d’identités chromatiques distinctes accompagnées de lignes directrices digitales et antenne.',
    },
    deliverables: [
      { en: 'Unified Channel Logothèque (Sports & Entertainment)', fr: 'Logothèque Unifiée (Sport & Divertissement)' },
      { en: 'beIN SERIES & beIN GOURMET Interface Identities', fr: 'Identités d’Interface beIN SERIES & GOURMET' },
      { en: 'Multi-Channel Brand & Social Guidelines', fr: 'Lignes Directrices de Marque & Réseaux Sociaux' },
    ],
    role: { en: 'Senior Brand & Interface Designer', fr: 'Senior Brand & Interface Designer' },
    tools: ['Illustrator', 'Photoshop', 'Brand Guidelines'],
    heroImage: '/images/projects/bein-logotheque-hero.jpg',
    galleryImages: ['/images/projects/bein-channel-identity-hero.jpg'],
    featured: false,
    order: 11,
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
]

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}

export function matchesDiscipline(project: Project, filter: Discipline | 'All'): boolean {
  if (filter === 'All') return true
  if (project.discipline === filter) return true
  return Boolean(project.secondaryDisciplines?.includes(filter))
}
