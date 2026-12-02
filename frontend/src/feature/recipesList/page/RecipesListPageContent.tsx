// recipesList/page/RecipesListPageContent.tsx
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useRecipes } from '../hooks/useRecipes'
import { RecipesList } from '../card/RecipesList'
import { RecipeFiltersPanel } from './RecipeFiltersPanel'
import { emptyFilters, filterRecipes } from '../model/recipeFilters'
import { useRecipesByProducts } from '../hooks/useRecipesByProducts'
import tomatoImage from '../../../assets/images/error-leaves.svg'
import '../RecipesListPage.css'

const PAGE_SIZE = 6

export function RecipesListPageContent() {
  const { data: allRecipes, isLoading, isError, refetch } = useRecipes()
  const [selectedPage, setPage] = useState(1)
  const [filters, setFilters] = useState(emptyFilters)
  const authors = new Map<string, string>()
  for (const recipe of allRecipes ?? []) {
    if (recipe.authorId) authors.set(recipe.authorId, recipe.authorName || recipe.authorId)
  }
  const candidates = filterRecipes(allRecipes ?? [], filters)
  const products = filters.products.filter(product => filters.checkedIds.includes(product.id))
  const byProducts = useRecipesByProducts(candidates, products)
  const checkingProducts = products.length > 0 && candidates.length > 0
  const matchedIds = new Set(byProducts.data)
  const results = checkingProducts ? candidates.filter(recipe => matchedIds.has(recipe.id)) : candidates
  const loading = isLoading || (checkingProducts && byProducts.isLoading)
  const productError = checkingProducts && byProducts.isError

  const totalItems = results.length
  const totalPages = Math.ceil(totalItems / PAGE_SIZE)

  const page = Math.min(selectedPage, totalPages || 1)
  const startIndex = (page - 1) * PAGE_SIZE
  const currentRecipes = results.slice(startIndex, startIndex + PAGE_SIZE)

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

  if (isError) {
    return (
      <main className="catalog-error" aria-label="Каталог рецептов">
        <section className="catalog-error-band" role="alert">
          <img src={tomatoImage} alt="" />
          <div>
            <h1>Что-то пошло не так</h1>
            <p>Попробуйте пока что приготовить<br />хотя-бы бутерброд</p>
            <button type="button" onClick={() => void refetch()}>Попробовать снова</button>
          </div>
        </section>
      </main>
    )
  }

  return (
    <main className="catalog-main">
      <div className="catalog-header">
        <h1 className="catalog-title">Каталог рецептов</h1>
        <Link className="add-recipe-btn" to="/recipes/new">
          Добавить
        </Link>
      </div>

      <div className="catalog-results">
        <RecipeFiltersPanel
          filters={filters}
          authors={authors}
          onChange={next => { setFilters(next); setPage(1) }}
        />
        {productError ? (
          <div className="catalog-empty" role="alert">
            Не удалось проверить ингредиенты
            <button type="button" onClick={() => void byProducts.refetch()}>Попробовать снова</button>
          </div>
        ) : !loading && totalItems === 0 ? (
          <div className="catalog-empty" role="status">Рецепты не найдены</div>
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
