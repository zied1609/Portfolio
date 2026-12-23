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
  'bein-channel-identity': { slug: 'bein-channel-identity', category: 'Channel Identity' },
  'bein-branding-logotheque': { slug: 'bein-branding-logotheque', category: 'Brand System' },
  'bein-fifa-world-cup-russia-2018': { slug: 'bein-world-cup-russia-2018', category: 'FIFA Broadcast' },
  'bein-diverse-on-air-graphics': { slug: 'bein-on-air-graphics', category: 'On-Air Graphics' },
  'bein-diverse-on-air-posters': { slug: 'bein-social-media-posters', category: 'Event Artworks' },
  'bein-afcon-2017': { slug: 'bein-afcon-2017', category: 'AFCON Broadcast' },
  'bein-summer-campaign': { slug: 'bein-summer-campaign', category: 'Broadcast Campaign' },
  'bein-ramadan-campaign': { slug: 'bein-ramadan-campaigns', category: 'Broadcast Campaign' },
  'tod-featuring-david-beckham': { slug: 'tod-beckham', category: 'Global Launch' },
  mccafe: { slug: 'mccafe', category: 'Art Direction' },
  'coca-cola-grinta': { slug: 'coca-cola-grinta', category: 'Coca-Cola 360°' },
  'coca-cola-euro-2012': { slug: 'coca-cola-euro-2012', category: 'Coca-Cola 360°' },
  'coca-cola-crazy-for-good': { slug: 'coca-cola-crazy-for-good', category: 'Coca-Cola 360°' },
  'coca-cola-my-business': { slug: 'coca-cola-crazy-for-good', category: 'Coca-Cola 360°' },
  'orange-anniversaire': { slug: 'orange-anniversaire', category: 'Orange Telecom' },
  'orange-500-millimes': { slug: 'orange-500-millimes', category: 'Orange Telecom' },
  'orange-fidelite': { slug: 'orange-fidelite', category: 'Orange Telecom' },
  'orange-b2b': { slug: 'orange-b2b', category: 'Orange B2B' },
  'orange-cle-3g': { slug: 'orange-yasmine', category: 'Orange Telecom' },
  'fanta-mams': { slug: 'fanta-mams', category: 'Fanta Campaign' },
  'fanta-fantiha': { slug: 'fanta-fantiha', category: 'Fanta Campaign' },
  tunisair: { slug: 'tunisair', category: 'Aviation Brand' },
  'landor-cheese': { slug: 'landor-cheese', category: 'FMCG Brand' },
  activia: { slug: 'activia', category: 'FMCG Brand' },
  nana: { slug: 'nana', category: 'Brand Campaign' },
  btk: { slug: 'btk', category: 'Banking Brand' },
  'choco-ping': { slug: 'choco-ping', category: 'FMCG Brand' },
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
