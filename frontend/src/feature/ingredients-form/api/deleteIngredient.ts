import { recipeApiBase } from '../../../library/api/recipeApiBase'

export async function deleteIngredient(
  token: string, recipeId: number, ingredientId: number,
) {
  const response = await fetch(`${recipeApiBase}/api/v1/recipes/${recipeId}/ingredients/${ingredientId}`, {
    method: 'DELETE', headers: { Authorization: `Bearer ${token}` },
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
