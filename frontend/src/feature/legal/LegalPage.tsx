import { useEffect, type ReactNode } from 'react'
import Footer from '../footer/Footer'
import Header from '../header/Header'
import './LegalPage.css'

type Props = {
  title: string
  children: ReactNode
}

export default function LegalPage({ title, children }: Props) {
  useEffect(() => {
    const previousTitle = document.title
    document.title = title
    window.scrollTo(0, 0)
    return () => { document.title = previousTitle }
  }, [title])

  return (
    <div className="legal-page">
      <Header />
      <main className="legal-main">
        <article className="legal-document" aria-labelledby="legal-title">
          <h1 id="legal-title">{title}</h1>
          <p className="legal-date">
            <strong>Дата вступления в силу:</strong> <time dateTime="2026-09-01">01.09.26</time>
          </p>
          {children}
        </article>
      </main>
      <Footer />
    </div>
  )
}
