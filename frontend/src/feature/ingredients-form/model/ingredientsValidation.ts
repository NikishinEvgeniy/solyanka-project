import type { Product } from '../../productsList/model/Product'

export type IngredientPayload = { product_id: number; amount: number; unit: string }

export type IngredientRow = {
  key: string
  product: Product | null
  unit: string
  amount: string
}

export type IngredientRowErrors = { product?: string; unit?: string; amount?: string }
export type IngredientsErrors = Record<string, IngredientRowErrors | undefined>

let counter = 0

export function createIngredientRow(): IngredientRow {
  counter += 1
  return { key: `ingredient-${counter}`, product: null, unit: '', amount: '' }
}

/** Приводит ввод пользователя («0,5», « 250 ») к числу с точкой или возвращает null. */
export function parseAmount(raw: string): number | null {
  const value = raw.trim().replace(',', '.')
  if (!/^\d{1,5}(\.\d{1,5})?$/.test(value)) return null
  return Number(value)
}

export function validateIngredients(rows: IngredientRow[]): IngredientsErrors {
  const errors: IngredientsErrors = {}
  const seen = new Map<number, string>()

  for (const row of rows) {
    const rowErrors: IngredientRowErrors = {}

    if (!row.product) {
      rowErrors.product = 'Выберите продукт из списка'
    } else if (seen.has(row.product.id)) {
      rowErrors.product = 'Этот продукт уже добавлен в рецепт'
    } else {
      seen.set(row.product.id, row.key)
    }

    if (!row.unit.trim()) {
      rowErrors.unit = 'Укажите единицу измерения'
    } else if (row.unit.trim().length > 50) {
      rowErrors.unit = 'Введите не более 50 символов'
    }

    if (!row.amount.trim()) {
      rowErrors.amount = 'Укажите количество'
    } else {
      const amount = parseAmount(row.amount)
      if (amount === null) rowErrors.amount = 'Введите число, например 250 или 0,5'
      else if (amount <= 0) rowErrors.amount = 'Количество должно быть больше нуля'
    }

    if (Object.keys(rowErrors).length) errors[row.key] = rowErrors
  }

  return errors
}

export function hasIngredientErrors(errors: IngredientsErrors): boolean {
  return Object.keys(errors).length > 0
}

export function toIngredientsPayload(rows: IngredientRow[]): IngredientPayload[] {
  return rows.map((row) => ({
    product_id: row.product!.id,
    amount: parseAmount(row.amount)!,
    unit: row.unit.trim(),
  }))
}
