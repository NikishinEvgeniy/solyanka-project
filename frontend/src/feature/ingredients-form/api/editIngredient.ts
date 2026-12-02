import { recipeApiBase } from '../../../library/api/recipeApiBase'

import type { IngredientPayload } from '../model/ingredientsValidation'

export async function editIngredient(
  token: string, recipeId: number, ingredientId: number, ingredient: IngredientPayload,
) {
  const response = await fetch(`${recipeApiBase}/api/v1/recipes/${recipeId}/ingredients/${ingredientId}`, {
    method: 'PUT',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(ingredient),
  })
  if (response.ok) return
  const messages: Record<number, string> = {
    400: 'Проверьте данные ингредиента',
    401: 'Сессия истекла. Войдите снова',
    403: 'Недостаточно прав для изменения ингредиента',
    404: 'Рецепт или ингредиент не найден',
    409: 'Этот продукт уже добавлен в рецепт',
  }
  throw new Error(messages[response.status] ?? `Не удалось выполнить запрос (HTTP ${response.status})`)
}
