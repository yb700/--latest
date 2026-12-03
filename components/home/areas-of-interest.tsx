import Link from "next/link"
import { blogCategoryPath, type BlogCategorySlug } from "@/lib/blog-categories"

const areas: {
    title: string
    description: string
    blogSlug: BlogCategorySlug
}[] = [
    {
        title: "Mergers and Acquisitions",
        description: "Deal structures, due diligence, takeover rules, merger control and the latest UK transactions.",
        blogSlug: "mergers-and-acquisitions",
    },
    {
        title: "Banking and Finance",
        description: "Lending, capital markets, financial regulation and the deals shaping UK finance.",
        blogSlug: "banking-and-finance",
    },
    {
        title: "Competition and Regulation",
        description: "CMA and CAT decisions, class actions, market investigations and regulatory enforcement.",
        blogSlug: "competition-and-regulation",
    },
    {
        title: "Sport Deals and Regulation",
        description: "Club takeovers, ownership rules, broadcasting rights and sports governance.",
        blogSlug: "sports-deals-and-regulation",
    },
]

export function AreasOfInterest() {
    return (
        <section className="bg-[#FAF9F7] px-4 py-16 sm:px-6" aria-labelledby="topics-heading">
            <div className="mx-auto max-w-[1200px]">
                <div className="mb-10 text-center">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8A8780]">
                        Topics
                    </p>
                    <h2 id="topics-heading" className="mt-2 text-3xl font-semibold tracking-[-0.5px] text-[#151515] sm:text-4xl">
                        Four areas of commercial law
                    </h2>
                </div>
                <div className="grid grid-cols-1 gap-5 min-[701px]:grid-cols-2 min-[1001px]:grid-cols-4">
                    {areas.map((area) => (
                        <Link
                            key={area.title}
                            href={blogCategoryPath(area.blogSlug)}
                            className="flex h-full flex-col gap-2 rounded-xl border border-[#E7E4DF] bg-white p-7 shadow-[0_2px_8px_rgba(0,0,0,0.05)]"
                        >
                            <span className="text-xl font-semibold leading-snug tracking-[-0.5px] text-[#151515]">{area.title}</span>
                            <span className="text-sm leading-relaxed text-[#5E5E5E]">{area.description}</span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    )
}
