import type { RefObject } from 'react'
import { useKeycloak } from '@react-keycloak/web'
import { useQueryClient } from '@tanstack/react-query'
import { addIngredient } from '../api/addIngredient'
import { editIngredient } from '../api/editIngredient'
import { fetchProducts } from '../../productsList/hooks/useProducts'
import { deleteIngredient } from '../api/deleteIngredient'
import { parseAmount, type IngredientRow } from '../model/ingredientsValidation'

type FormState = {
  submittingRef: RefObject<boolean>
  setBusy: (busy: boolean) => void
  setNotice: (message: string) => void
}

export function useIngredientActions(recipeId: number | undefined, { submittingRef, setBusy, setNotice }: FormState) {
  const { keycloak } = useKeycloak()
  const queryClient = useQueryClient()

  async function persistIngredient(action: (token: string, recipeId: number) => Promise<void>, reportInDialog = false) {
    if (recipeId === undefined || submittingRef.current) return false
    submittingRef.current = true
    setBusy(true)
    setNotice('')
    try {
      await keycloak.updateToken(30)
      if (!keycloak.token) throw new Error('Сессия истекла. Войдите снова')
      await action(keycloak.token, recipeId)
      void queryClient.invalidateQueries({ queryKey: ['recipes'] })
      // POST returns only a message. Reload the list to obtain the assigned ingredient ID.
      await queryClient.invalidateQueries({ queryKey: ['recipe', String(recipeId)] })
      return true
    } catch (error) {
      if (reportInDialog) throw error
      setNotice(error instanceof Error ? error.message : 'Не удалось выполнить запрос')
      return false
    } finally {
      submittingRef.current = false
      setBusy(false)
    }
  }

  function saveIngredientRow(row: IngredientRow) {
    return persistIngredient(async (token, recipeId) => {
      const amount = parseAmount(row.amount)
      if (!row.product || amount === null) throw new Error('Проверьте данные ингредиента')
      let productId = row.product.id
      if (productId === undefined && row.ingredientId !== undefined) {
        const products = await queryClient.fetchQuery({
          queryKey: ['products'],
          queryFn: ({ signal }) => fetchProducts(token, signal),
        })
        const matches = products.filter(product => product.title === row.product?.title)
        if (matches.length === 1) productId = matches[0].id
      }
      if (productId === undefined) throw new Error('Выберите продукт из списка')
      const payload = { product_id: productId, amount, unit: row.unit.trim() }
      if (row.ingredientId === undefined) await addIngredient(token, recipeId, payload)
      else await editIngredient(token, recipeId, row.ingredientId, payload)
    })
  }

  function deleteIngredientRow(id: number) {
    return persistIngredient((token, recipeId) => deleteIngredient(token, recipeId, id), true)
  }

  return { saveIngredientRow, deleteIngredientRow }
}
