import type { ReactNode } from 'react'
import Header from '../header/Header'
import Footer from '../footer/Footer'
import './RecipesListPage.css'

export default function CatalogLayout({ children }: { children: ReactNode }) {
  return (
    <div className="recipes-page">
      <div className="catalog-viewport">
        <Header />
        {children}
      </div>
      <Footer />
    </div>
  )
}
