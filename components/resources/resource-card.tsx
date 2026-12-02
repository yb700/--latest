import type { Resource } from '@/lib/resources'
import { resourceHref } from '@/lib/resources'

export function ResourceCard({ resource }: { resource: Resource }) {
    const href = resourceHref(resource)
    const label = resource.kind === 'book' ? 'View on Amazon' : 'Visit site'

    return (
        <article className="flex h-full flex-col rounded-2xl border border-[#E7E4DF] bg-white p-6 shadow-[0_2px_8px_rgba(0,0,0,0.05)]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8A8780]">
                {resource.kind === 'book' ? 'Book' : 'Official site'}
            </p>
            <h3 className="mt-2 text-lg font-semibold leading-snug tracking-[-0.5px] text-[#151515]">{resource.title}</h3>
            {resource.author ? <p className="mt-1 text-sm text-[#8A8780]">{resource.author}</p> : null}
            <p className="mt-3 flex-1 text-sm leading-relaxed text-[#5E5E5E]">{resource.note}</p>
            <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 text-sm font-semibold text-[#151515] underline underline-offset-4"
            >
                {label}
            </a>
        </article>
    )
}
