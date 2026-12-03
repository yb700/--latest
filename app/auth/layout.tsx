import type { Metadata } from 'next'

/** Keep the staff sign-in page out of Google results. */
export const metadata: Metadata = {
    robots: {
        index: false,
        follow: false,
    },
}

export default function AuthLayout({ children }: { children: React.ReactNode }) {
    return children
}
