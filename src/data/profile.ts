import type { LocalizedText } from '@/lib/i18n'
import { assetPath } from '@/lib/assetPath'

export const profile = {
  name: 'Zied Belghith',
  initials: 'ZB',
  email: 'zied.belghith@gmail.com',
  phone: '+1 514 912 4060',
  phoneHref: 'tel:+15149124060',
  linkedin: 'https://www.linkedin.com/in/ziedbelghith/',
  portfolioLegacy: 'https://ziedbelghith.myportfolio.com/',
  location: {
    en: 'Montréal, QC, Canada',
    fr: 'Montréal (QC), Canada',
  },
  role: {
    en: 'Senior Product Designer & Design Engineer (AI)',
    fr: 'Senior Product Designer & Design Engineer (IA)',
  },
  availability: {
    en: 'Montréal, QC · Open to Principal / Staff roles & select advisory',
    fr: 'Montréal, QC · Ouvert aux postes Principal / Staff & mandats choisis',
  },
  cvFiles: {
    en: assetPath('/cv/Zied_Belghith_CV_EN.pdf'),
    fr: assetPath('/cv/Zied_Belghith_CV_FR.pdf'),
  },
  hero: {
    headline: {
      en: 'Design that ships.',
      fr: 'Design that ships.',
    },
    subheadline: {
      en: 'Senior Product Designer & AI Design Engineer with 17 years across 3 continents. I turn behavioral data, design systems, and real GitHub prototypes into validated products—cutting dev time by up to 60%.',
      fr: 'Senior Product Designer & Design Engineer (IA) avec 17 ans d’expérience sur 3 continents. Je transforme les données comportementales, les design systems et des prototypes dans le vrai code GitHub en produits validés — jusqu’à -60 % de temps de développement.',
    },
  },
  metrics: [
    {
      value: '17+',
      label: { en: 'Years across 3 continents', fr: 'Ans sur 3 continents' },
      detail: { en: 'Montréal · Doha · Tunis', fr: 'Montréal · Doha · Tunis' },
    },
    {
      value: '-60%',
      label: { en: 'Development time', fr: 'Temps de développement' },
      detail: { en: 'Prototype-first in real codebases', fr: 'Prototype-first dans le vrai code' },
    },
    {
      value: '3.5M+',
      label: { en: 'Annual platform users', fr: 'Utilisateurs annuels' },
      detail: { en: 'Bonjour-santé.ca healthcare redesign', fr: 'Refonte santé Bonjour-santé.ca' },
    },
    {
      value: '17',
      label: { en: 'Creative distinctions', fr: 'Distinctions créatives' },
      detail: { en: "Dubai Lynx Award · 16× Pros d'Or", fr: "Dubai Lynx Award · 16× Pros d'Or" },
    },
  ],
  trustedBrands: [
    'Bonjour-santé',
    'Tootelo Innovation',
    'beIN Media Group',
    'TOD Streaming',
    'Property Finder',
    'Bloop360',
    'Otokee',
    'FIFA World Cup 2022',
  ],
  workflowSteps: [
    {
      id: 'analytics',
      index: '01',
      title: {
        en: 'Behavioral data before Figma',
        fr: 'Données comportementales avant Figma',
      },
      subtitle: {
        en: 'PostHog · Microsoft Clarity · Google Analytics · Power BI',
        fr: 'PostHog · Microsoft Clarity · Google Analytics · Power BI',
      },
      summary: {
        en: 'Every design cycle starts in real production telemetry. Session replays and funnel data expose silent friction—like subscription churn patterns caught early before becoming support escalations.',
        fr: 'Chaque cycle de design commence dans la télémétrie réelle. Les relectures Clarity et les données d’usage révèlent les frictions silencieuses — comme un churn d’abonnement repéré avant qu’il ne devienne une escalade.',
      },
      deliverable: {
        en: 'Friction audit & validated problem statement',
        fr: 'Audit de friction & problème produit validé',
      },
      codePreview: `// 01.clarity-signal.ts
export const cycleInput = {
  sources: ["PostHog", "Microsoft Clarity", "Power BI", "GA4"],
  finding: "Silent subscription churn on step 3 checkout",
  compliance: "Quebec Law 25 · Human-in-the-loop required",
  action: "Redesign flow before sprint commitment"
}`,
    },
    {
      id: 'skills',
      index: '02',
      title: {
        en: 'Design systems as Claude Code skills',
        fr: 'Design systems en skills Claude Code',
      },
      subtitle: {
        en: 'Design Tokens · Brand Rules · Agentic Plugins',
        fr: 'Design Tokens · Chartes Graphiques · Plugins Agentiques',
      },
      summary: {
        en: 'Instead of static PDF guidelines, I encode design systems, semantic tokens, and brand guardrails directly into reusable Claude Code skills—so AI-assisted interfaces stay strictly on brand across every product.',
        fr: 'Plutôt que des chartes figées en PDF, j’encode les design systems, tokens sémantiques et règles de marque en skills Claude Code réutilisables — pour que toute UI générée reste fidèle à la marque sur toute la suite produit.',
      },
      deliverable: {
        en: 'Executable design-system.skill + token pipeline',
        fr: 'design-system.skill exécutable + pipeline de tokens',
      },
      codePreview: `# design-system.skill.md
surface:  bg-canvas (#FFFFFF / #09090B)
accent:   cobalt-600 (#2563EB / #60A5FA)
type:     Google Sans (Display) + Onest (UI & Labels)
a11y:     WCAG 2.1 AA · Contrast >= 4.5:1
handoff:  Chain with QA + DEV review agents`,
    },
    {
      id: 'prototype',
      index: '03',
      title: {
        en: 'Prototype-first in the real GitHub repo',
        fr: 'Prototype-first dans le vrai repo GitHub',
      },
      subtitle: {
        en: 'GitHub · Local Branch · Real Components & Logic',
        fr: 'GitHub · Branche locale · Vrais composants & logique',
      },
      summary: {
        en: 'I clone the platform repository and prototype directly inside the real codebase. Stakeholders test a live, interactive product before engineering starts—eliminating mid-sprint redesigns.',
        fr: 'Je clone le dépôt GitHub de la plateforme et je prototype directement dans le vrai code. Les clients testent un prototype fonctionnel avant le début du développement — mettant fin aux refontes en plein sprint.',
      },
      deliverable: {
        en: 'Client-validated working prototype (-60% dev time)',
        fr: 'Prototype fonctionnel validé client (-60 % temps de dev)',
      },
      codePreview: `$ git checkout -b proto/bonsai-clinical-triage
$ claude "/apply-design-system --tokens=law25-health"
✓ Real components wired with role-based permissions
✓ Interactive clinical decision tree + human handoff
✓ Stakeholder sign-off BEFORE sprint 14 kickoff`,
    },
    {
      id: 'handoff',
      index: '04',
      title: {
        en: 'Agent-verified handoff & QA',
        fr: 'Handoff vérifié par agents & QA',
      },
      subtitle: {
        en: 'DEV · QA · UX/UI · Compliance Checks',
        fr: 'Vérifications DEV · QA · UX/UI · Conformité',
      },
      summary: {
        en: 'Before handover, an automated agentic review checks every deliverable against engineering, QA, UX/UI, and client requirements. Teams receive certainty—not ambiguous mockups.',
        fr: 'Avant chaque remise, une revue par agents vérifie chaque livrable selon les exigences DEV, QA, UX/UI et client. Les équipes reçoivent de la certitude — pas des maquettes ambiguës.',
      },
      deliverable: {
        en: 'Zero-ambiguity PR & multi-team design system sync',
        fr: 'PR sans ambiguïté & design system synchronisé',
      },
      codePreview: `// 04.preflight-review.json
{
  "devReadiness":   "PASS — real repo components & states",
  "uxCompliance":   "PASS — WCAG AA + Quebec Law 25",
  "qaEdgeCases":    "PASS — empty, loading, error, multi-role",
  "devTimeSaved":   "Up to 60% faster delivery"
}`,
    },
  ],
  capabilities: [
    {
      number: '01',
      disciplineKey: 'Web' as const,
      title: { en: 'Web Platforms & Marketplaces', fr: 'Plateformes Web & Marketplaces' },
      description: {
        en: 'High-traffic web platforms, responsive redesigns, complex search & map filtering, and accessible B2B2C journeys built for millions of annual sessions.',
        fr: 'Plateformes web à fort trafic, refontes responsives, recherche et filtres complexes, et parcours B2B2C accessibles conçus pour des millions d’utilisateurs.',
      },
      tags: ['Information Architecture', 'Responsive Web', 'Accessibility (WCAG)', 'Conversion UX'],
    },
    {
      number: '02',
      disciplineKey: 'Mobile' as const,
      title: { en: 'Mobile Products (iOS & Android)', fr: 'Applications Mobiles (iOS & Android)' },
      description: {
        en: 'Streaming, live sports, and consumer mobile experiences built around thumb ergonomics, clear navigation hierarchies, and fluid multi-screen continuity.',
        fr: 'Applications de streaming, sport en direct et produits grand public pensés autour de l’ergonomie mobile, d’une navigation limpide et d’une continuité multi-écrans.',
      },
      tags: ['iOS & Android UI', 'Streaming & OTT', 'Interactive Flows', 'Micro-interactions'],
    },
    {
      number: '03',
      disciplineKey: 'SaaS' as const,
      title: { en: 'AI-Integrated SaaS & Regulated Products', fr: 'SaaS IA & Produits Réglementés' },
      description: {
        en: 'Dense data dashboards, HR & real estate platforms, multi-role permissions, and human-in-the-loop conversational AI under strict privacy frameworks (Quebec Law 25).',
        fr: 'Tableaux de bord denses, plateformes RH et immobilières, permissions multirôles et IA conversationnelle avec contrôle humain sous conformité stricte (Loi 25 du Québec).',
      },
      tags: ['SaaS Dashboards', 'Conversational AI', 'Role-Based Access', 'Quebec Law 25'],
    },
    {
      number: '04',
      disciplineKey: 'API' as const,
      title: { en: 'API-Ready Design Systems & AI Workflows', fr: 'Design Systems, Tokens & Workflows IA' },
      description: {
        en: 'Tokenized multi-platform component libraries, Claude Code skills carrying brand rules, and real-code GitHub prototyping that unites design and engineering.',
        fr: 'Bibliothèques multi-plateformes basées sur des tokens, skills Claude Code portant la charte graphique et prototypage direct dans GitHub entre design et ingénierie.',
      },
      tags: ['Design Tokens', 'Claude Code Skills', 'Figma → Code', 'Multi-Platform Systems'],
    },
    {
      number: '05',
      disciplineKey: 'Branding' as const,
      title: { en: 'Digital Brand Identity & Visual Systems', fr: 'Identité de Marque & Systèmes Visuels' },
      description: {
        en: 'End-to-end brand universes—logos, typography, color architecture, motion systems, and scalable guidelines built for apps, broadcast networks, and global events.',
        fr: 'Univers de marque complets — logos, typographie, couleurs, langage motion et lignes directrices évolutives pour applications, chaînes TV et événements mondiaux.',
      },
      tags: ['Brand Architecture', 'Logo Systems', 'Guidelines', 'Broadcast & Digital'],
    },
  ],
  experience: [
    {
      period: { en: 'Oct 2023 – Present', fr: 'Oct. 2023 – Présent' },
      role: { en: 'UX/UI Designer, Product & AI', fr: 'UX/UI Designer, Produit & IA' },
      company: 'Tootelo Innovation Inc.',
      location: { en: 'Québec, Canada', fr: 'Québec, Canada' },
      summary: {
        en: 'Designing digital health, HR, real estate, and SaaS platforms with complex business logic, role-based permissions, AI features, and sensitive personal data under Quebec Law 25.',
        fr: 'Conception de produits de santé numérique, RH, immobilier et SaaS reposant sur une logique d’affaires complexe, des permissions par rôle, l’IA et la conformité Loi 25 du Québec.',
      },
      highlights: [
        {
          en: 'Introduced a prototype-first process in the real GitHub codebase that cut development time by up to 60% and ended mid-sprint redesigns.',
          fr: 'Mise en place d’un processus prototype-first dans le vrai code GitHub qui a réduit le temps de développement jusqu’à 60 % et mis fin aux refontes en plein sprint.',
        },
        {
          en: 'Built Claude Code skills carrying design systems, tokens, and brand guidelines, chained with plugins into a repeatable workflow from analysis to QA.',
          fr: 'Création de skills Claude Code portant le design system, les tokens et la charte graphique, chaînés en un workflow reproductible de l’analyse au QA.',
        },
        {
          en: 'Analyzed PostHog, Google Analytics, Microsoft Clarity, and Power BI before every cycle—uncovering a silent subscription churn pattern via Clarity session replays.',
          fr: 'Analyse PostHog, GA, Microsoft Clarity et Power BI avant chaque cycle — détection d’un churn d’abonnement silencieux via les relectures Clarity.',
        },
        {
          en: 'Designed end-to-end UX/UI of a regulated healthcare AI chatbot: conversational flows, intent states, clinical decision trees, and human-in-the-loop checkpoints.',
          fr: 'Conception UX/UI complète d’un chatbot IA sur une plateforme de santé réglementée : parcours conversationnels, arbres de décision cliniques et transfert vers réviseur humain.',
        },
      ],
    },
    {
      period: { en: 'Jun 2023 – Present', fr: 'Juin 2023 – Présent' },
      role: { en: 'Senior UX/UI Designer & Art Director', fr: 'Senior UX/UI Designer & Directeur Artistique' },
      company: { en: 'Independent (Freelance)', fr: 'Indépendant (Pigiste)' },
      location: { en: 'Greater Montréal, Canada', fr: 'Grand Montréal, Canada' },
      summary: {
        en: 'Brand identity systems, web & mobile UX/UI, and art direction for digital products—from discovery and wireframes to development-ready high-fidelity prototypes.',
        fr: 'Identités de marque, UX/UI web et mobile et direction artistique pour produits numériques — de la découverte jusqu’aux prototypes haute fidélité prêts pour le développement.',
      },
      highlights: [
        {
          en: 'Brand identity and scalable visual systems (logo, color, typography, guidelines) across digital touchpoints.',
          fr: 'Identité de marque et systèmes visuels évolutifs (logo, couleurs, typographie, guidelines) sur tous les points de contact.',
        },
        {
          en: 'Repeat clients driven by rapid onboarding, minimal revision cycles, and reliable on-time delivery.',
          fr: 'Clients récurrents grâce à une intégration rapide, peu de cycles de révision et des livraisons à temps.',
        },
      ],
    },
    {
      period: { en: 'Aug 2015 – May 2023', fr: 'Août 2015 – Mai 2023' },
      role: { en: 'Senior Creative Designer', fr: 'Senior Creative Designer' },
      company: 'beIN MEDIA GROUP',
      location: { en: 'Doha, Qatar', fr: 'Doha, Qatar' },
      summary: {
        en: 'Brand custodian for beIN Media Group and sub-brands across global sports, entertainment, news, and streaming products.',
        fr: 'Gardien de la marque beIN Media Group et de ses sous-marques sur le sport mondial, le divertissement, l’information et les produits streaming.',
      },
      highlights: [
        {
          en: 'Launched TOD, beIN’s streaming app, from zero: brand universe, UX/UI, design system, and social presence.',
          fr: 'Lancement de TOD, l’application de streaming de beIN, de zéro : univers de marque, UX/UI, design system et présence digitale.',
        },
        {
          en: 'Led brand identity for FIFA World Cup Qatar 2022 broadcast coverage for hundreds of millions of viewers; supported Russia 2018.',
          fr: 'Direction de l’identité de marque de la Coupe du monde de la FIFA Qatar 2022 pour des centaines de millions de spectateurs ; appui pour Russie 2018.',
        },
        {
          en: 'Led the 2017 beIN brand relaunch and designed branding & full UI for beIN News, Series, and Gourmet channels.',
          fr: 'Direction du relancement de marque beIN 2017 et conception de l’identité et des interfaces des chaînes beIN News, Series et Gourmet.',
        },
      ],
    },
    {
      period: { en: 'Mar 2012 – Jul 2015', fr: 'Mars 2012 – Juil. 2015' },
      role: { en: 'Head of Design / Art Director', fr: 'Head of Design / Directeur Artistique' },
      company: 'FP7 McCann',
      location: { en: 'Tunisia', fr: 'Tunisie' },
      summary: {
        en: 'Led a team of graphic designers on integrated 360° brand and digital initiatives for Coca-Cola, Fanta, Sprite, Shell, Orange, Mercedes-Benz, and Fiat.',
        fr: 'Direction d’une équipe de designers sur des initiatives de marque 360° pour Coca-Cola, Fanta, Sprite, Shell, Orange, Mercedes-Benz et Fiat.',
      },
      highlights: [],
    },
    {
      period: { en: 'Jul 2009 – Jul 2012', fr: 'Juil. 2009 – Juil. 2012' },
      role: { en: 'Art Director', fr: 'Directeur Artistique' },
      company: 'Huge Advertising',
      location: { en: 'Tunisia', fr: 'Tunisie' },
      summary: {
        en: 'Art direction for Sony, LG, GlobalNet, and Apple; launched iStore, the first Apple-focused retail brand in Tunisia. Earlier roles at TBWA\\POINTCARRE and Karoui & Karoui (2008–2009).',
        fr: 'Direction artistique pour Sony, LG, GlobalNet et Apple ; lancement d’iStore, premier espace dédié Apple en Tunisie. Postes antérieurs chez TBWA\\POINTCARRE et Karoui & Karoui (2008–2009).',
      },
      highlights: [],
    },
  ],
  skillGroups: [
    {
      title: { en: 'Product & Design', fr: 'Produit & Design' },
      items: [
        'Product Design',
        'UX/UI Design',
        'AI Product Design',
        'Design Systems',
        'Design Tokens',
        'Prototyping',
        'Figma',
        'Information Architecture',
        'Brand Identity',
        'Accessibility (WCAG)',
      ],
    },
    {
      title: { en: 'AI & Design Engineering', fr: 'IA & Design Engineering' },
      items: [
        'Claude Code (Skills & Plugins)',
        'Agentic Workflows',
        'Human-in-the-Loop AI',
        'Conversational AI',
        'Prompt Engineering',
        'GitHub & Git',
        'Real-Code Prototyping',
        'Generative AI',
      ],
    },
    {
      title: { en: 'Data & Research', fr: 'Données & Recherche' },
      items: [
        'PostHog',
        'Microsoft Clarity',
        'Google Analytics',
        'Power BI',
        'Product Analytics',
        'Behavioral Analysis',
        'User Research',
        'Usability Testing',
      ],
    },
    {
      title: { en: 'Delivery & Compliance', fr: 'Livraison & Conformité' },
      items: [
        'Design Handoff',
        'QA & Agentic Review',
        'Agile / Sprint Workflows',
        'SaaS Architecture',
        'Role-Based Permissions',
        'Quebec Law 25',
        'Stakeholder Alignment',
      ],
    },
  ],
  certifications: [
    { name: 'Microsoft UX Design Specialization', date: 'Nov 2024' },
    { name: 'Agile Project Management Certification', date: 'Apr 2024' },
    { name: 'University of Michigan — UX Research & Design Specialization', date: 'Mar 2024' },
    { name: 'Google UX Design Professional Certificate', date: 'Aug 2023' },
  ],
  awards: [
    {
      title: 'Dubai Lynx Award',
      detail: { en: 'International creative recognition', fr: 'Reconnaissance créative internationale' },
    },
    {
      title: "16× Pros d'Or Awards",
      detail: { en: 'Creative & design excellence', fr: 'Excellence créative et design' },
    },
  ],
  education: {
    school: 'ESSTeD — École Supérieure des Sciences et Technologies du Design',
    degree: { en: 'Advertising & Graphic Design (2003–2008)', fr: 'Publicité et Design Graphique (2003–2008)' },
  },
}
