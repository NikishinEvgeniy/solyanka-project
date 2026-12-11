// recipesList/page/RecipesListPageContent.tsx
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useRecipePage, useRecipes } from '../hooks/useRecipes'
import { RecipesList } from '../card/RecipesList'
import { RecipeFiltersPanel } from './RecipeFiltersPanel'
import { emptyFilters, filterRecipes } from '../model/recipeFilters'
import { useRecipesByProducts } from '../hooks/useRecipesByProducts'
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
    if (mine) return
    const timer = setTimeout(() => setDebouncedTitle(searchTitle), 300)
    return () => clearTimeout(timer)
  }, [mine, searchTitle])

  const products = filters.products.filter(product => filters.checkedIds.includes(product.id))
  const waitingForTitle = !mine && searchTitle !== '' && searchTitle !== debouncedTitle
  const catalog = useRecipePage({
    page: selectedPage - 1,
    limit: PAGE_SIZE,
    title: waitingForTitle ? debouncedTitle : searchTitle,
    ingredients: products.map(product => product.title),
  }, !mine && !waitingForTitle)

  const { data: allRecipes, isLoading, isError, refetch } = useRecipes(mine)
  const candidates = mine ? filterRecipes(allRecipes ?? [], filters) : []
  const byProducts = useRecipesByProducts(candidates, mine ? products : [], mine)
  const checkingDetails = mine && candidates.length > 0
  const matchedIds = new Set(byProducts.data)
  const results = checkingDetails ? candidates.filter(recipe => matchedIds.has(recipe.id)) : candidates
  const loading = mine
    ? isLoading || (checkingDetails && byProducts.isLoading)
    : waitingForTitle || catalog.isLoading
  const productError = checkingDetails && byProducts.isError

  const catalogPage = waitingForTitle ? undefined : catalog.data
  const totalPages = mine
    ? Math.ceil(results.length / PAGE_SIZE)
    : catalogPage?.totalPages ?? catalogPageCount
  const page = mine || catalogPage ? Math.min(selectedPage, totalPages || 1) : selectedPage
  const startIndex = (page - 1) * PAGE_SIZE
  const currentRecipes = mine ? results.slice(startIndex, startIndex + PAGE_SIZE) : catalogPage?.recipes ?? []

  if (!mine && catalogPage) {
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
  const ownerLoadError = mine && !products.length && productError

  if (mine && (isError || ownerLoadError)) {
    return (
      <main className="catalog-error" aria-label={title}>
        <ServerLoadError onRetry={() => void (isError ? refetch() : byProducts.refetch())} />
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
          titleMaxLength={mine ? undefined : 100}
          filters={filters}
          onChange={next => {
            setFilters(next)
            setPage(1)
            setCatalogPageCount(0)
          }}
        />
        {!mine && !waitingForTitle && catalog.isError ? (
          <div className="catalog-error">
            <ServerLoadError onRetry={() => void catalog.refetch()} />
          </div>
        ) : productError ? (
          <div className="catalog-empty" role="alert">
            Не удалось проверить ингредиенты
            <button type="button" onClick={() => void byProducts.refetch()}>Попробовать снова</button>
          </div>
        ) : !loading && currentRecipes.length === 0 ? (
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
