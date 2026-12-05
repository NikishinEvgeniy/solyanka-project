import type { Recipe } from './Recipe'
import type { RecipeData } from '../../recipe/model/Recipe'
import type { Product } from '../../productsList/model/Product'

export type RecipeFilters = {
  title: string
  products: Product[]
  checkedIds: number[]
}

export const emptyFilters: RecipeFilters = { title: '', products: [], checkedIds: [] }

const normalize = (text: string) => text.trim().toLowerCase()

export function filterRecipes(recipes: Recipe[], filters: RecipeFilters) {
  const title = normalize(filters.title)
  return recipes.filter(recipe => normalize(recipe.title).startsWith(title))
}

export function matchesProducts(recipe: RecipeData | null, products: Product[]) {
  if (!recipe) return false
  const titles = new Set(recipe.ingredients?.map(ingredient => normalize(ingredient.title)))
  return products.every(product => titles.has(normalize(product.title)))
}
