import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { toBlogListPost, type BlogPostSource } from '@/lib/blog-listing'
import { previewDealOfTheWeek, selectDealOfTheWeek, type DealWeekCard } from '@/lib/deal-week'
import { shouldUseNewsFixtures } from '@/lib/news-preview'

export async function loadDealOfTheWeek(preview: boolean): Promise<DealWeekCard | null> {
    try {
        const supabase = createClient()
        const { data, error } = await supabase
            .from('posts')
            .select('id, title, slug, excerpt, short_preview, published_at, created_at, status')
            .eq('status', 'published')

        if (!error && data) {
            const chosen = selectDealOfTheWeek((data as BlogPostSource[]).map(toBlogListPost))
            if (chosen) return chosen
        }
    } catch (error) {
        console.error('Error fetching the deal of the week:', error)
    }

    if (shouldUseNewsFixtures(preview)) return previewDealOfTheWeek()
    return null
}

export async function DealOfTheWeekBand({ preview = false }: { preview?: boolean }) {
    const deal = await loadDealOfTheWeek(preview)
    if (!deal) return null
    return <DealOfTheWeekCard deal={deal} />
}

export function DealOfTheWeekCard({ deal }: { deal: DealWeekCard }) {
    const keyLaw = deal.rows.find((row) => row.label === 'Key law')

    return (
        <section className="bg-[#FAF9F7] px-4 pb-2 pt-6 sm:px-6" aria-label="Deal of the week">
            <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-8 rounded-xl bg-[#151515] p-7 text-[#FAF9F7] min-[701px]:grid-cols-2 sm:p-12">
                <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C9CCD3]">Deal of the week</p>
                    <h2 className="mt-3 text-2xl font-semibold leading-snug tracking-[-0.5px] sm:text-3xl">{deal.title}</h2>
                    {keyLaw ? <p className="mt-3 text-sm text-[#C9CCD3]">Key law: {keyLaw.value}</p> : null}
                </div>
                <div>
                    {deal.summary ? <p className="mb-5 leading-relaxed text-[#E6E7EB]">{deal.summary}</p> : null}
                    <Link href={deal.href} className="text-sm font-medium text-white underline underline-offset-4">
                        Read post
                    </Link>
                    {deal.sample ? <p className="mt-3 text-xs text-[#C9CCD3]">Sample preview. Not a live post.</p> : null}
                </div>
            </div>
        </section>
    )
}

