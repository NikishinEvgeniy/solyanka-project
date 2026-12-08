import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useKeycloak } from '@react-keycloak/web'
import { getRecipe } from '../../recipe/api/getRecipe'
import { matchesProducts } from '../model/recipeFilters'
import type { Product } from '../../productsList/model/Product'
import type { Recipe } from '../model/Recipe'

export function useRecipesByProducts(recipes: Recipe[], products: Product[], mine: boolean) {
  const { keycloak } = useKeycloak()
  const queryClient = useQueryClient()

  const author = mine ? keycloak.subject : undefined
  return useQuery({
    queryKey: ['recipes', 'products', mine, author, recipes.map(recipe => recipe.id), products.map(product => product.title)],
    enabled: (mine || products.length > 0) && recipes.length > 0 && !!keycloak.authenticated,
    queryFn: async ({ signal }) => {
      await keycloak.updateToken(30)
      const token = keycloak.token
      if (!token) throw new Error('No token')

      const matched: number[] = []
      for (let start = 0; start < recipes.length; start += 6) {
        signal.throwIfAborted()
        const batch = recipes.slice(start, start + 6)
        const matches = await Promise.all(batch.map(async recipe => {
          const id = String(recipe.id)
          const details = await queryClient.fetchQuery({
            queryKey: ['recipe', id],
            queryFn: ({ signal }) => getRecipe(id, token, signal),
            staleTime: 30_000,
          })
          return (!mine || (!!author && details?.author_id === author)) && matchesProducts(details, products)
        }))
        matched.push(...batch.filter((_, index) => matches[index]).map(recipe => recipe.id))
      }
      return matched
    },
  })
}
