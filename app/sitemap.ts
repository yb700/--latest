import { MetadataRoute } from 'next'
import { createClient } from '@/lib/supabase/server'
import { CANONICAL_PRODUCTION_ORIGIN } from '@/lib/site-url'

function pageUrl(path: string): string {
    const base = CANONICAL_PRODUCTION_ORIGIN.replace(/\/$/, '')
    if (!path || path === '/') return base
    return `${base}${path.startsWith('/') ? path : `/${path}`}`
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const supabase = createClient()

    // Get all published posts
    const { data: posts } = await supabase
        .from('posts')
        .select('slug, updated_at')
        .eq('status', 'published')

    const staticPages = [
        {
            url: pageUrl('/'),
            lastModified: new Date(),
            changeFrequency: 'daily' as const,
            priority: 1,
        },
        {
            url: pageUrl('/about'),
            lastModified: new Date(),
            changeFrequency: 'monthly' as const,
            priority: 0.8,
        },
        {
            url: pageUrl('/blog'),
            lastModified: new Date(),
            changeFrequency: 'daily' as const,
            priority: 0.9,
        },
        {
            url: pageUrl('/news'),
            lastModified: new Date(),
            changeFrequency: 'daily' as const,
            priority: 0.8,
        },
        {
            url: pageUrl('/contact'),
            lastModified: new Date(),
            changeFrequency: 'monthly' as const,
            priority: 0.6,
        },
        {
            url: pageUrl('/glossary'),
            lastModified: new Date(),
            changeFrequency: 'monthly' as const,
            priority: 0.5,
        },
        {
            url: pageUrl('/search'),
            lastModified: new Date(),
            changeFrequency: 'weekly' as const,
            priority: 0.4,
        },
        {
            url: pageUrl('/privacy'),
            lastModified: new Date(),
            changeFrequency: 'yearly' as const,
            priority: 0.3,
        },
        {
            url: pageUrl('/terms'),
            lastModified: new Date(),
            changeFrequency: 'yearly' as const,
            priority: 0.3,
        },
    ]

    const postPages = (posts || []).map((post) => ({
        url: pageUrl(`/blog/${post.slug}`),
        lastModified: new Date(post.updated_at),
        changeFrequency: 'monthly' as const,
        priority: 0.7,
    }))

    return [...staticPages, ...postPages]
}

