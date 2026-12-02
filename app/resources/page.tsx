import type { Metadata } from 'next'
import { ResourceCard } from '@/components/resources/resource-card'
import {
    AFFILIATE_DISCLOSURE,
    RESOURCE_TOPICS,
    hasAffiliateTag,
    resourcesForTopic,
} from '@/lib/resources'

export const metadata: Metadata = {
    title: 'Recommended reading | ClearCut Law',
    description: 'Books and official sites that help with vacation scheme and training contract applications.',
}

export default function ResourcesPage() {
    return (
        <div className="bg-[#FAF9F7]">
            <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
                <header className="mx-auto max-w-3xl text-center">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8A8780]">Resources</p>
                    <h1 className="mt-2 text-3xl font-semibold tracking-[-0.5px] text-[#151515] sm:text-4xl">Recommended reading</h1>
                    <p className="mt-4 text-lg leading-relaxed text-[#5E5E5E]">
                        Books and official sites that help with vacation scheme and training contract applications.
                    </p>
                    {hasAffiliateTag() ? (
                        <p className="mt-4 text-sm leading-relaxed text-[#5E5E5E]">{AFFILIATE_DISCLOSURE}</p>
                    ) : null}
                </header>

                <div className="mt-12 space-y-14">
                    {RESOURCE_TOPICS.map((topic) => {
                        const items = resourcesForTopic(topic.id)
                        const grid =
                            items.length <= 1
                                ? 'mx-auto grid max-w-md grid-cols-1'
                                : items.length === 2
                                  ? 'mx-auto grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2'
                                  : 'mx-auto grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 xl:gap-6'
                        return (
                            <section key={topic.id} aria-labelledby={`topic-${topic.id}`}>
                                <h2
                                    id={`topic-${topic.id}`}
                                    className="text-center text-2xl font-semibold tracking-[-0.5px] text-[#151515]"
                                >
                                    {topic.title}
                                </h2>
                                <ul className={`mt-6 list-none ${grid}`}>
                                    {items.map((item) => (
                                        <li key={item.id} className="min-w-0">
                                            <ResourceCard resource={item} />
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}
