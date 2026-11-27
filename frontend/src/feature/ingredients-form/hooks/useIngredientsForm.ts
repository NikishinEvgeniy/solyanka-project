import { useCallback, useState } from 'react'
import {
  createIngredientRow,
  hasIngredientErrors,
  toIngredientsPayload,
  validateIngredients,
} from '../model/ingredientsValidation'
import type { IngredientRow, IngredientRowErrors, IngredientsErrors } from '../model/ingredientsValidation'

/**
 * Состояние формы ингредиентов. Хук держит страница, а компонент <IngredientsForm form={...} />
 * только отображает его — так страница может вызвать validate() и toPayload() при сохранении.
 */
export function useIngredientsForm(initialRows: IngredientRow[] = []) {
  const [rows, setRows] = useState<IngredientRow[]>(initialRows)
  const [errors, setErrors] = useState<IngredientsErrors>({})

  /** Проверяет все строки, показывает ошибки и возвращает true, если всё заполнено верно. */
  const validate = useCallback(() => {
    const result = validateIngredients(rows)
    setErrors(result)
    return !hasIngredientErrors(result)
  }, [rows])

  /** Данные для отправки на сервер: [{ product_id, amount, unit }]. */
  const toPayload = useCallback(() => toIngredientsPayload(rows), [rows])

  const reset = useCallback(() => {
    setRows([])
    setErrors({})
  }, [])

  const addRow = useCallback((row = createIngredientRow()) => {
    setRows(current => [...current, row])
  }, [])

  function updateRow(key: string, patch: Partial<IngredientRow>, field?: keyof IngredientRowErrors) {
    setRows(current => current.map(row => row.key === key ? { ...row, ...patch } : row))
    setErrors(current => {
      if (!field) return { ...current, [key]: undefined }
      const rowErrors = { ...current[key] }
      delete rowErrors[field]
      return { ...current, [key]: Object.keys(rowErrors).length ? rowErrors : undefined }
    })
  }

  function removeRow(key: string) {
    setRows(current => current.filter(row => row.key !== key))
    setErrors(current => {
      const remaining = { ...current }
      delete remaining[key]
      return remaining
    })
  }

  return { rows, errors, addRow, updateRow, removeRow, validate, toPayload, reset }
}

export type IngredientsFormState = ReturnType<typeof useIngredientsForm>
