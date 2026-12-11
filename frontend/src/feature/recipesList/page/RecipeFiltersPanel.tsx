import { useState } from 'react'
import ProductsListModal from '../../productsList/ProductsListModal'
import type { Product } from '../../productsList/model/Product'
import { emptyFilters, type RecipeFilters } from '../model/recipeFilters'

type Props = {
  showAuthor: boolean
  titleMaxLength?: number
  filters: RecipeFilters
  onChange: (filters: RecipeFilters) => void
}

export function RecipeFiltersPanel({ filters, onChange, showAuthor, titleMaxLength }: Props) {
  const [isOpen, setOpen] = useState(false)
  const [selectedId, setSelectedId] = useState<number>()
  const [authorText, setAuthorText] = useState('')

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
          maxLength={titleMaxLength} value={filters.title}
          onChange={event => onChange({ ...filters, title: event.target.value })} />
        {showAuthor && <input type="text" aria-label="Найти по автору" placeholder="Найти по автору"
          value={authorText} onChange={event => setAuthorText(event.target.value)} />}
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
        setAuthorText('')
        onChange(emptyFilters)
      }}>Сбросить всё</button>
      <ProductsListModal isOpen={isOpen} onClose={() => setOpen(false)} onSelect={addProduct}
        selectedId={selectedId !== undefined && filters.checkedIds.includes(selectedId) ? selectedId : undefined} />
    </aside>
  )
}
