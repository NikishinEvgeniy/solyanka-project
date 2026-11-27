import { recipeApiBase } from '../../../library/api/recipeApiBase'
import type { IngredientPayload } from '../model/ingredientsValidation'

export async function addIngredient(token: string, recipeId: number, ingredient: IngredientPayload) {
  const query = new URLSearchParams({
    product_id: String(ingredient.product_id),
    amount: String(ingredient.amount),
    unit: ingredient.unit,
  })
  const response = await fetch(`${recipeApiBase}/api/v1/recipes/${recipeId}/ingredients?${query}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!response.ok) {
    const messages: Record<number, string> = {
      400: 'Проверьте данные ингредиента',
      401: 'Сессия истекла. Войдите снова',
      403: 'Недостаточно прав для добавления ингредиента',
      404: 'Рецепт или продукт не найден',
      409: 'Этот продукт уже добавлен в рецепт',
    }
    throw new Error(messages[response.status] ?? 'Не удалось добавить ингредиент. Попробуйте ещё раз')
  }
}
