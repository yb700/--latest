import type { BlogCategorySlug } from '@/lib/blog-categories'

/**
 * Amazon Associates tracking ID, for example clearcutlaw-21.
 * Leave this empty until the tag is approved. One line is the switch.
 */
export const AMAZON_ASSOCIATES_TAG = ''

export const AFFILIATE_DISCLOSURE =
    'Some links are affiliate links, so ClearCut Law may earn a small commission at no extra cost to you.'

export function hasAffiliateTag(): boolean {
    return AMAZON_ASSOCIATES_TAG.trim().length > 0
}

/** Amazon UK product link. The tag is added only when AMAZON_ASSOCIATES_TAG is set. */
export function amazonUkUrl(asin: string): string {
    const base = `https://www.amazon.co.uk/dp/${asin}`
    const tag = AMAZON_ASSOCIATES_TAG.trim()
    if (!tag) return base
    return `${base}?tag=${encodeURIComponent(tag)}`
}

export type ResourceTopicId =
    | 'commercial-awareness'
    | 'ma-corporate-finance'
    | 'competition-law'
    | 'sport-law'
    | 'sqe'

export type Resource = {
    id: string
    topic: ResourceTopicId
    kind: 'book' | 'site'
    title: string
    author: string | null
    note: string
    asin?: string
    url?: string
}

export const RESOURCE_TOPICS: { id: ResourceTopicId; title: string }[] = [
    { id: 'commercial-awareness', title: 'Commercial awareness' },
    { id: 'ma-corporate-finance', title: 'M&A and corporate finance' },
    { id: 'competition-law', title: 'Competition law' },
    { id: 'sport-law', title: 'Sport law' },
    { id: 'sqe', title: 'SQE preparation' },
]

export const RESOURCES: Resource[] = [
    {
        id: 'stoakes-commercial',
        topic: 'commercial-awareness',
        kind: 'book',
        title: 'All You Need To Know About Commercial Awareness',
        author: 'Christopher Stoakes',
        note: 'A short guide to how businesses make money, written for vacation scheme and training contract interviews.',
        asin: '095749467X',
    },
    {
        id: 'stoakes-city',
        topic: 'commercial-awareness',
        kind: 'book',
        title: 'All You Need To Know About The City',
        author: 'Christopher Stoakes',
        note: 'Explains who does what in London\'s financial markets, which sits behind most finance applications.',
        asin: '0957494661',
    },
    {
        id: 'gullifer-payne',
        topic: 'ma-corporate-finance',
        kind: 'book',
        title: 'Corporate Finance Law: Principles and Policy',
        author: 'Louise Gullifer and Jennifer Payne',
        note: 'Sets out how companies raise money and how investors are protected, which is the legal frame for most takeovers.',
        asin: '1509979743',
    },
    {
        id: 'whish-bailey',
        topic: 'competition-law',
        kind: 'book',
        title: 'Competition Law',
        author: 'Richard Whish and David Bailey',
        note: 'The standard account of UK and EU competition law, including mergers, cartels and abuse of dominance.',
        asin: '0198836325',
    },
    {
        id: 'james-sport',
        topic: 'sport-law',
        kind: 'book',
        title: 'Sports Law',
        author: 'Mark James',
        note: 'Covers how the law shapes how sport is played, run and sold, from player contracts to club ownership.',
        asin: '113755925X',
    },
    {
        id: 'sra-sqe',
        topic: 'sqe',
        kind: 'site',
        title: 'Solicitors Qualifying Examination',
        author: 'Solicitors Regulation Authority',
        note: 'The regulator\'s own account of SQE1, SQE2 and qualifying work experience.',
        url: 'https://www.sra.org.uk/become-solicitor/sqe/',
    },
    {
        id: 'barbri-sqe',
        topic: 'sqe',
        kind: 'site',
        title: 'SQE preparation courses',
        author: 'BARBRI',
        note: 'An established provider of online courses for SQE1 and SQE2.',
        url: 'https://www.barbri.com/sqe',
    },
    {
        id: 'bpp-sqe',
        topic: 'sqe',
        kind: 'site',
        title: 'SQE courses',
        author: 'BPP',
        note: 'Compares taught and self-study SQE courses from a long-standing law school.',
        url: 'https://www.bpp.com/law/sqe/courses',
    },
    {
        id: 'ulaw-sqe',
        topic: 'sqe',
        kind: 'site',
        title: 'The SQE explained',
        author: 'The University of Law',
        note: 'Sets out how The University of Law prepares candidates for the SQE assessments.',
        url: 'https://www.law.ac.uk/study/postgraduate/sqe/',
    },
]

const POST_CATEGORY_IDS: Record<BlogCategorySlug, string[]> = {
    'mergers-and-acquisitions': ['gullifer-payne', 'stoakes-city'],
    'banking-and-finance': ['stoakes-city', 'stoakes-commercial'],
    'competition-and-regulation': ['whish-bailey'],
    'sports-deals-and-regulation': ['james-sport'],
}

export function resourceHref(resource: Resource): string {
    if (resource.kind === 'book' && resource.asin) return amazonUkUrl(resource.asin)
    return resource.url ?? 'https://www.amazon.co.uk/'
}

export function resourcesForTopic(topic: ResourceTopicId): Resource[] {
    return RESOURCES.filter((item) => item.topic === topic)
}

/** One or two items for the end of a post. No category means no box. */
export function resourcesForPostCategory(slug: BlogCategorySlug | null): Resource[] {
    if (!slug) return []
    const ids = POST_CATEGORY_IDS[slug] ?? []
    return ids
        .map((id) => RESOURCES.find((item) => item.id === id))
        .filter((item): item is Resource => Boolean(item))
        .slice(0, 2)
}
