import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function HeroSection() {
    return (
        <section className="bg-[#F3F1ED] px-4 pb-8 pt-10 sm:px-6 sm:pb-10 sm:pt-12" aria-labelledby="intro-heading">
            <div className="mx-auto max-w-[820px] text-center">
                <h1
                    id="intro-heading"
                    className="text-[2.4rem] font-semibold leading-[1.1] tracking-[-0.5px] text-[#151515] sm:text-5xl"
                >
                    UK deals, finance, competition and sport, explained in plain English.
                </h1>
                <p className="mx-auto mt-5 max-w-[620px] text-lg leading-relaxed text-[#5E5E5E]">
                    From takeovers and bank deals to competition rulings and club ownership, ClearCut Law explains what happened, why it matters and the law behind it. New stories every week.
                </p>
                <div className="mt-7">
                    <Link href="/legal-news">
                        <Button size="lg" className="px-7">
                            Read the latest news
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    )
}
