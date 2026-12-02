import { useId, useState } from 'react'
import ProductsListModal from '../../productsList/ProductsListModal'
import type { Product } from '../../productsList/model/Product'
import { emptyFilters, type RecipeFilters } from '../model/recipeFilters'

type Props = {
  filters: RecipeFilters
  onChange: (filters: RecipeFilters) => void
  authors: Map<string, string>
}

export function RecipeFiltersPanel({ filters, onChange, authors }: Props) {
  const [isOpen, setOpen] = useState(false)
  const [selectedId, setSelectedId] = useState<number>()
  const authorListId = useId()
  const nameCounts = new Map<string, number>()
  for (const name of authors.values()) nameCounts.set(name, (nameCounts.get(name) ?? 0) + 1)
  const authorOptions = new Map([...authors].map(([id, name]) =>
    [nameCounts.get(name) === 1 ? name : `${name} (${id})`, id],
  ))

  function addProduct(product: Product) {
    setOpen(false)
    setSelectedId(product.id)
    onChange({
      ...filters,
      products: filters.products.some(item => item.id === product.id)
        ? filters.products : [...filters.products, product],
      checkedIds: [...new Set([...filters.checkedIds, product.id])],
    })
  }

  return (
    <aside className="recipe-filters" aria-label="Фильтры">
      <h2>Фильтры</h2>
      <div className="recipe-filters-search">
        <span>Поиск</span>
        <input type="search" aria-label="Найти по названию" placeholder="Найти по названию"
          value={filters.title} onChange={event => onChange({ ...filters, title: event.target.value })} />
        <input type="text" aria-label="Найти по автору" placeholder="Найти по автору"
          value={filters.authorSearch} list={authorListId} disabled={!authors.size}
          title={!authors.size ? 'Данные об авторах недоступны' : undefined}
          onChange={event => {
            const authorSearch = event.target.value
            onChange({ ...filters, authorSearch, authorId: authorOptions.get(authorSearch) ?? '' })
          }} />
        <datalist id={authorListId}>
          {[...authorOptions.keys()].map(label => <option key={label} value={label} />)}
        </datalist>
      </div>
      <fieldset>
        <legend>Продукт</legend>
        {filters.products.map(product => (
          <label key={product.id}>
            <input type="checkbox" checked={filters.checkedIds.includes(product.id)}
              onChange={event => onChange({
                ...filters,
                checkedIds: event.target.checked
                  ? [...filters.checkedIds, product.id]
                  : filters.checkedIds.filter(id => id !== product.id),
              })} />
            {product.title}
          </label>
        ))}
      </fieldset>
      <button type="button" className="add-recipe-btn" onClick={() => setOpen(true)}>Добавить продукт</button>
      <button type="button" className="recipe-filters-reset" onClick={() => {
        setSelectedId(undefined)
        onChange(emptyFilters)
      }}>Сбросить всё</button>
      <ProductsListModal isOpen={isOpen} onClose={() => setOpen(false)} onSelect={addProduct}
        selectedId={selectedId !== undefined && filters.checkedIds.includes(selectedId) ? selectedId : undefined} />
    </aside>
  )
}
