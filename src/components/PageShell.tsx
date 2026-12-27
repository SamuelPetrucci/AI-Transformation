import type { ReactNode } from 'react'
import Header from './Header'
import Footer from './Footer'
import HashNavigation from './HashNavigation'
import BookCallButton from './BookCallButton'

export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <HashNavigation />
      <main className="min-h-screen text-ink">
        <Header />
        <div className="pt-16 md:pt-20">{children}</div>
        <Footer />
      </main>
      <BookCallButton />
    </>
  )
}
