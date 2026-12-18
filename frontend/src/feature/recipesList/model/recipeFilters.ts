import type { Product } from '../../productsList/model/Product'

export type RecipeFilters = {
  title: string
  products: Product[]
  checkedIds: number[]
}

export const emptyFilters: RecipeFilters = { title: '', products: [], checkedIds: [] }
