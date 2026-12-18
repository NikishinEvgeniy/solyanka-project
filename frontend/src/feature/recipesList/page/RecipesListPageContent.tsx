// recipesList/page/RecipesListPageContent.tsx
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useRecipePage } from '../hooks/useRecipes'
import { RecipesList } from '../card/RecipesList'
import { RecipeFiltersPanel } from './RecipeFiltersPanel'
import { emptyFilters } from '../model/recipeFilters'
import ServerLoadError from '../../../library/feedback/ServerLoadError'
import '../RecipesListPage.css'

const PAGE_SIZE = 6

export function RecipesListPageContent({ mine }: { mine: boolean }) {
  const [selectedPage, setPage] = useState(1)
  const [filters, setFilters] = useState(emptyFilters)
  const [debouncedTitle, setDebouncedTitle] = useState('')
  const [catalogPageCount, setCatalogPageCount] = useState(0)
  const searchTitle = filters.title.trim()

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedTitle(searchTitle), 300)
    return () => clearTimeout(timer)
  }, [searchTitle])

  const products = filters.products.filter(product => filters.checkedIds.includes(product.id))
  const waitingForTitle = searchTitle !== '' && searchTitle !== debouncedTitle
  const catalog = useRecipePage({
    page: selectedPage - 1,
    limit: PAGE_SIZE,
    title: waitingForTitle ? debouncedTitle : searchTitle,
    ingredients: products.map(product => product.title),
  }, !waitingForTitle, mine)

  const loading = waitingForTitle || catalog.isLoading
  const catalogPage = waitingForTitle ? undefined : catalog.data
  const totalPages = catalogPage?.totalPages ?? catalogPageCount
  const page = catalogPage ? Math.min(selectedPage, totalPages || 1) : selectedPage
  const currentRecipes = catalogPage?.recipes ?? []

  if (catalogPage) {
    // Keep pagination available while fetching another page of the same results.
    if (catalogPageCount !== totalPages) setCatalogPageCount(totalPages)
    if (selectedPage > page) setPage(page)
  }

  const buildPageList = (current: number, total: number): Array<number | '…'> => {
    if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
    const pages = new Set<number>([1, total, current - 1, current, current + 1])
    const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b)
    const result: Array<number | '…'> = []
    for (let i = 0; i < sorted.length; i++) {
      if (i > 0 && sorted[i] - sorted[i - 1] > 1) result.push('…')
      result.push(sorted[i])
    }
    return result
  }

  const title = mine ? 'Мои рецепты' : 'Каталог рецептов'

  if (!waitingForTitle && catalog.isError) {
    return (
      <main className="catalog-error catalog-list-error" aria-label={title}>
        <ServerLoadError onRetry={() => void catalog.refetch()} />
      </main>
    )
  }

  return (
    <main className="catalog-main">
      <div className="catalog-header">
        <h1 className="catalog-title">{title}</h1>
        <Link className="add-recipe-btn" to="/recipes/new">
          Добавить
        </Link>
      </div>

      <div className="catalog-results">
        <RecipeFiltersPanel
          showAuthor={!mine}
          filters={filters}
          onChange={next => {
            setFilters(next)
            setPage(1)
            setCatalogPageCount(0)
          }}
        />
        {!loading && currentRecipes.length === 0 ? (
          <div className="catalog-empty" role="status">Ничего не найдено</div>
        ) : (
          <RecipesList recipes={currentRecipes} isLoading={loading} skeletonCount={PAGE_SIZE} />
        )}
      </div>

      {totalPages > 1 && (
        <nav className="pagination" aria-label="Навигация по страницам">
          {buildPageList(page, totalPages).map((item, idx) =>
            item === '…' ? (
              <span key={`e-${idx}`} className="pagination-ellipsis">
                …
              </span>
            ) : (
              <button
                key={item}
                type="button"
                className={`pagination-item${item === page ? ' is-active' : ''}`}
                onClick={() => setPage(item)}
                aria-current={item === page ? 'page' : undefined}
              >
                {item}
              </button>
            ),
          )}
        </nav>
      )}
    </main>
  )
}
