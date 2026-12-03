import Link from 'next/link'
import { BLOG_CATEGORY_PRESENTATION } from '@/lib/blog-categories'
import {
    blogCardDateIso,
    blogCardSummary,
    formatBlogCardDate,
    PINNED_FEATURED_POST_SETTING,
    toBlogListPost,
    type BlogListPost,
    type BlogPostSource,
    oneSentenceSummary,
} from '@/lib/blog-listing'
import { formatNewsCardDate } from '@/lib/news'
import { newsCategoryShortLabel } from '@/lib/news-categories'
import { getNewsPage } from '@/lib/news-data'
import { shouldUseNewsFixtures } from '@/lib/news-preview'
import { createClient } from '@/lib/supabase/server'
import type { NewsListItem } from '@/lib/news'

type FeaturedBlog = {
    title: string
    href: string
    category: string | null
    date: string
    summary: string | null
}

async function loadFeaturedNews(preview: boolean): Promise<NewsListItem | null> {
    const { items } = await getNewsPage({
        limit: 1,
        preview: preview && shouldUseNewsFixtures(true),
    })
    return items[0] ?? null
}

async function loadFeaturedBlog(): Promise<BlogListPost | null> {
    try {
        const supabase = createClient()
        const { data: setting } = await supabase
            .from('site_settings')
            .select('value')
            .eq('key', PINNED_FEATURED_POST_SETTING)
            .maybeSingle()

        const pinnedId = setting?.value?.trim() || null
        if (pinnedId) {
            const { data: pinned } = await supabase
                .from('posts')
                .select('*, post_categories(categories(slug))')
                .eq('id', pinnedId)
                .eq('status', 'published')
                .maybeSingle()

            if (pinned) return toBlogListPost(pinned as BlogPostSource)
        }

        const { data } = await supabase
            .from('posts')
            .select('*, post_categories(categories(slug))')
            .eq('status', 'published')
            .order('published_at', { ascending: false })
            .limit(1)

        const latest = data?.[0]
        return latest ? toBlogListPost(latest as BlogPostSource) : null
    } catch (error) {
        console.error('Error fetching the featured blog post:', error)
        return null
    }
}

function featuredBlogCard(post: BlogListPost): FeaturedBlog {
    const iso = blogCardDateIso({ publishedAt: post.publishedAt, createdAt: post.createdAt })
    return {
        title: post.title,
        href: `/blog/${post.slug}`,
        category: post.categorySlug ? BLOG_CATEGORY_PRESENTATION[post.categorySlug].label : null,
        date: formatBlogCardDate(iso),
        summary: blogCardSummary(post),
    }
}

export async function FeaturedPair({ preview = false }: { preview?: boolean }) {
    const [news, blog] = await Promise.all([loadFeaturedNews(preview), loadFeaturedBlog()])
    if (!news && !blog) return null

    const blogCard = blog
        ? featuredBlogCard(blog)
        : preview && shouldUseNewsFixtures(true)
          ? {
                title: 'Manchester City and the 115 Charges',
                href: '/blog',
                category: 'Sport',
                date: '30 Sep 2026',
                summary:
                    "An overview of the Premier League's case against Manchester City, examining the charges, the commission's decision and what happens next.",
            }
          : null
    const newsMeta = news
        ? [newsCategoryShortLabel(news.category), formatNewsCardDate(news.published_at)].filter(Boolean).join(' · ')
        : ''
    const blogMeta = blogCard ? [blogCard.category, blogCard.date].filter(Boolean).join(' · ') : ''

    return (
        <section className="bg-[#FAF9F7] px-4 pb-2 pt-6 sm:px-6" aria-label="Featured">
            <div
                className={`mx-auto grid max-w-[1200px] grid-cols-1 gap-6 ${
                    news && blogCard ? 'min-[701px]:grid-cols-2' : ''
                }`}
            >
                {news ? (
                    <article className="flex h-full flex-col rounded-xl border border-[#E7E4DF] bg-white p-7 shadow-[0_2px_8px_rgba(0,0,0,0.05)] sm:p-9">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8A8780]">Featured news</p>
                        {newsMeta ? <p className="mt-3 text-sm text-[#5E5E5E]">{newsMeta}</p> : null}
                        <h2 className="mt-3 text-2xl font-semibold leading-snug tracking-[-0.5px] text-[#151515] sm:text-3xl">
                            {news.headline}
                        </h2>
                        {oneSentenceSummary(news.summary) ? (
                            <p className="mt-3 leading-relaxed text-[#5E5E5E]">{oneSentenceSummary(news.summary)}</p>
                        ) : null}
                        <Link href="/news" className="mt-auto pt-5 text-sm font-medium text-[#151515] underline underline-offset-4">
                            Read news
                        </Link>
                    </article>
                ) : null}
                {blogCard ? (
                    <article className="flex h-full flex-col rounded-xl border border-[#E7E4DF] bg-white p-7 shadow-[0_2px_8px_rgba(0,0,0,0.05)] sm:p-9">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8A8780]">Featured blog</p>
                        {blogMeta ? <p className="mt-3 text-sm text-[#5E5E5E]">{blogMeta}</p> : null}
                        <h2 className="mt-3 text-2xl font-semibold leading-snug tracking-[-0.5px] text-[#151515] sm:text-3xl">
                            {blogCard.title}
                        </h2>
                        {blogCard.summary ? <p className="mt-3 leading-relaxed text-[#5E5E5E]">{blogCard.summary}</p> : null}
                        <Link
                            href={blogCard.href}
                            className="mt-auto pt-5 text-sm font-medium text-[#151515] underline underline-offset-4"
                        >
                            Read post
                        </Link>
                    </article>
                ) : null}
            </div>
        </section>
    )
}
