import manifest from './marquee-manifest.json'
import { assetPath } from '@/lib/assetPath'

export interface MarqueeProject {
  id: string
  title: string
  category: string
  image: string
  href: string
  isInternal: boolean
}

const internalSlugMap: Record<string, { slug: string; category: string }> = {
  'bonjour-sante': { slug: 'bonjour-sante', category: 'Web & AI Health' },
  bloop360: { slug: 'bloop360', category: 'HR SaaS' },
  otokee: { slug: 'otokee', category: 'Web Marketplace' },
  'property-finder-website': { slug: 'property-finder', category: 'Web UX' },
  'bein-connect-user-interface': { slug: 'bein-connect', category: 'Mobile OTT' },
  'tod-user-interface': { slug: 'tod-ui-system', category: 'Design System' },
  'tod-branding': { slug: 'tod-branding', category: 'Brand Identity' },
  'job-search-platform': { slug: 'job-search-platform', category: 'SaaS Case Study' },
  'bein-news-rebranding': { slug: 'bein-news-rebranding', category: 'Broadcast UI' },
  'mobile-app-for-fast-food-restaurant': {
    slug: 'restaurant-mobile-app',
    category: 'Mobile App',
  },
  'bein-channel-identity': { slug: 'bein-brand-architecture', category: 'Channel Identity' },
  'bein-branding-logotheque': { slug: 'bein-brand-architecture', category: 'Brand System' },
  'bein-fifa-world-cup-russia-2018': { slug: 'bein-world-cup-broadcast', category: 'FIFA Broadcast' },
  'bein-diverse-on-air-graphics': { slug: 'bein-world-cup-broadcast', category: 'On-Air Graphics' },
  'bein-diverse-on-air-posters': { slug: 'bein-world-cup-broadcast', category: 'Event Artworks' },
  'bein-afcon-2017': { slug: 'bein-world-cup-broadcast', category: 'AFCON Broadcast' },
  'bein-summer-campaign': { slug: 'bein-world-cup-broadcast', category: 'Broadcast Campaign' },
  'bein-ramadan-campaign': { slug: 'bein-world-cup-broadcast', category: 'Broadcast Campaign' },
  'tod-featuring-david-beckham': { slug: 'tod-beckham-launch', category: 'Global Launch' },
  mccafe: { slug: 'global-brands-archive', category: 'Art Direction' },
  'coca-cola-grinta': { slug: 'global-brands-archive', category: 'Coca-Cola 360°' },
  'coca-cola-euro-2012': { slug: 'global-brands-archive', category: 'Coca-Cola 360°' },
  'coca-cola-crazy-for-good': { slug: 'global-brands-archive', category: 'Coca-Cola 360°' },
  'coca-cola-my-business': { slug: 'global-brands-archive', category: 'Coca-Cola 360°' },
  'orange-anniversaire': { slug: 'global-brands-archive', category: 'Orange Telecom' },
  'orange-500-millimes': { slug: 'global-brands-archive', category: 'Orange Telecom' },
  'orange-fidelite': { slug: 'global-brands-archive', category: 'Orange Telecom' },
  'orange-b2b': { slug: 'global-brands-archive', category: 'Orange B2B' },
  'orange-cle-3g': { slug: 'global-brands-archive', category: 'Orange Telecom' },
  'fanta-mams': { slug: 'global-brands-archive', category: 'Fanta Campaign' },
  'fanta-fantiha': { slug: 'global-brands-archive', category: 'Fanta Campaign' },
  tunisair: { slug: 'global-brands-archive', category: 'Aviation Brand' },
  'landor-cheese': { slug: 'global-brands-archive', category: 'FMCG Brand' },
  activia: { slug: 'global-brands-archive', category: 'FMCG Brand' },
  nana: { slug: 'global-brands-archive', category: 'Brand Campaign' },
  btk: { slug: 'global-brands-archive', category: 'Banking Brand' },
  'choco-ping': { slug: 'global-brands-archive', category: 'FMCG Brand' },
}

function inferCategory(id: string): string {
  if (internalSlugMap[id]) return internalSlugMap[id].category
  if (id.includes('fifa') || id.includes('afcon') || id.includes('on-air')) return 'Broadcast & Motion'
  if (id.includes('bein') || id.includes('tod')) return 'Broadcast Campaign'
  if (id.includes('coca-cola') || id.includes('fanta') || id.includes('mccafe')) return 'Global Campaign'
  if (id.includes('orange')) return 'Telecom Campaign'
  return 'Art Direction'
}

export const allMarqueeProjects: MarqueeProject[] = manifest.map((item) => {
  const internal = internalSlugMap[item.id]
  return {
    id: item.id,
    title: item.title,
    category: inferCategory(item.id),
    image: assetPath(item.image),
    href: internal ? `/work/${internal.slug}` : item.portfolioUrl,
    isInternal: Boolean(internal),
  }
})

// Split all 37 real portfolio works evenly across 2 opposite-scrolling rows,
// mixing product/UX/brand/broadcast/campaigns visually on both rows for rich variety.
export const marqueeRowOne: MarqueeProject[] = allMarqueeProjects.filter((_, idx) => idx % 2 === 0)
export const marqueeRowTwo: MarqueeProject[] = allMarqueeProjects.filter((_, idx) => idx % 2 === 1)
