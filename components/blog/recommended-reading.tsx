import { AFFILIATE_DISCLOSURE, hasAffiliateTag, resourceHref, resourcesForPostCategory } from '@/lib/resources'
import type { BlogCategorySlug } from '@/lib/blog-categories'

export function RecommendedReading({ category }: { category: BlogCategorySlug | null }) {
    const items = resourcesForPostCategory(category)
    if (items.length === 0) return null

    return (
        <aside className="mt-10 rounded-2xl border border-[#E7E4DF] bg-[#F3F1ED] p-6" aria-label="Recommended reading">
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#8A8780]">Recommended reading</h2>
            <ul className="mt-4 space-y-4">
                {items.map((item) => (
                    <li key={item.id}>
                        <a
                            href={resourceHref(item)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-[#151515] underline underline-offset-4"
                        >
                            {item.title}
                        </a>
                        {item.author ? <p className="mt-1 text-sm text-[#8A8780]">{item.author}</p> : null}
                        <p className="mt-1 text-sm leading-relaxed text-[#5E5E5E]">{item.note}</p>
                    </li>
                ))}
            </ul>
            {hasAffiliateTag() ? <p className="mt-4 text-sm leading-relaxed text-[#5E5E5E]">{AFFILIATE_DISCLOSURE}</p> : null}
        </aside>
    )
}
