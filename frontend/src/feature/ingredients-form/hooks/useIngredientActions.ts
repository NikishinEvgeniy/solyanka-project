import type { RefObject } from 'react'
import { useKeycloak } from '@react-keycloak/web'
import { useQueryClient } from '@tanstack/react-query'
import { addIngredient } from '../api/addIngredient'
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

  async function persistIngredient(action: (token: string, recipeId: number) => Promise<void>) {
    if (recipeId === undefined || submittingRef.current) return false
    submittingRef.current = true
    setBusy(true)
    setNotice('')
    try {
      await keycloak.updateToken(30)
      if (!keycloak.token) throw new Error('Сессия истекла. Войдите снова')
      await action(keycloak.token, recipeId)
      // POST returns only a message. Reload the list to obtain the assigned ingredient ID.
      await queryClient.invalidateQueries({ queryKey: ['recipe', String(recipeId)] })
      return true
    } catch (error) {
      setNotice(error instanceof Error ? error.message : 'Не удалось выполнить запрос')
      return false
    } finally {
      submittingRef.current = false
      setBusy(false)
    }
  }

  function addIngredientRow(row: IngredientRow) {
    return persistIngredient(async (token, recipeId) => {
      const amount = parseAmount(row.amount)
      if (!row.product || amount === null) throw new Error('Проверьте данные ингредиента')
      if (row.product.id === undefined) throw new Error('Выберите продукт из списка')
      await addIngredient(token, recipeId, { product_id: row.product.id, amount, unit: row.unit.trim() })
    })
  }

  function deleteIngredientRow(id: number) {
    return persistIngredient((token, recipeId) => deleteIngredient(token, recipeId, id))
  }

  return { addIngredientRow, deleteIngredientRow }
}
