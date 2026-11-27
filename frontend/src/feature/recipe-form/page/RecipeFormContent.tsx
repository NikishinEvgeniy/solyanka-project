import { NoticeContext } from '../../../library/feedback/notice'
import { useContext, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { useKeycloak } from '@react-keycloak/web'
import { Link, useNavigate } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'
import { validateRecipe, type FieldErrors } from '../model/validation'
import RecipeFormInformation from '../card/RecipeFormInformation'
import RecipeFormMetadata from '../card/RecipeFormMetadata'
import { fetchRecipes } from '../../recipesList/hooks/useRecipes'
import { addIngredient } from '../../ingredients-form/api/addIngredient'
import { deleteIngredient } from '../../ingredients-form/api/deleteIngredient'
import { parseAmount, type IngredientRow } from '../../ingredients-form/model/ingredientsValidation'
import type { RecipeData } from '../../recipe/model/Recipe'

import { IngredientsForm, useIngredientsForm } from '../../ingredients-form'

export type RecipeFormContentProps = {
  recipe?: RecipeData
  onSave: (token: string, title: string, description: string, image: File | undefined) => Promise<{ id: number }>
}

export default function RecipeFormContent({ recipe, onSave }: RecipeFormContentProps) {
  const { keycloak } = useKeycloak()
  const { notify } = useContext(NoticeContext)
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [title, setTitle] = useState(recipe?.title ?? '')
  const [description, setDescription] = useState(recipe?.description ?? '')
  const [image, setImage] = useState<File>()
  const [errors, setErrors] = useState<FieldErrors>({})
  const [savedRecipe, setSavedRecipe] = useState<{ id: number }>()
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState('')
  const [missingIngredient, setMissingIngredient] = useState(false)
  const submitting = useRef(false)
  const [removedPhoto, setRemovedPhoto] = useState(false)
  const ingredientsForm = useIngredientsForm()

  const savedRows = recipe && (recipe.ingredients ?? []).map(item => ({
    key: `saved-${item.id}`,
    ingredientId: item.id,
    product: { title: item.title },
    amount: String(item.amount),
    unit: item.unit,
  }))

  async function persistIngredient(action: (token: string, recipeId: number) => Promise<void>) {
    if (!recipe || submitting.current) return false
    submitting.current = true
    setBusy(true)
    setNotice('')
    try {
      await keycloak.updateToken(30)
      if (!keycloak.token) throw new Error('Сессия истекла. Войдите снова')
      await action(keycloak.token, recipe.id)
      // POST returns only a message. Reload the list to obtain the assigned ingredient ID.
      await queryClient.invalidateQueries({ queryKey: ['recipe', String(recipe.id)] })
      return true
    } catch (error) {
      setNotice(error instanceof Error ? error.message : 'Не удалось выполнить запрос')
      return false
    } finally {
      submitting.current = false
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

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting.current || !keycloak.authenticated) return
    setNotice('')
    const validation = validateRecipe(title, description, image)
    setErrors(validation)
    const ingredientsValid = Boolean(recipe) || ingredientsForm.validate()
    const needsIngredient = !recipe && !savedRecipe && ingredientsForm.rows.length === 0
    setMissingIngredient(needsIngredient)
    if (Object.keys(validation).length > 0 || !ingredientsValid || needsIngredient) return
    submitting.current = true
    setBusy(true)
    try {
      await keycloak.updateToken(30)
      if (!keycloak.token) throw new Error('Сессия истекла. Войдите снова')
      const normalized = title.trim().toLowerCase()
      if (!savedRecipe && normalized !== recipe?.title.trim().toLowerCase()) {
        const recipes = await fetchRecipes(keycloak.token)
        if (recipes.some(item => item.id !== recipe?.id && item.title.trim().toLowerCase() === normalized)) {
          setErrors({ title: 'Рецепт с таким названием уже существует' })
          return
        }
      }
      const ingredients = recipe ? [] : ingredientsForm.toPayload()
      const saved = savedRecipe ?? await onSave(keycloak.token, title, description, image)
      setSavedRecipe(saved)
      void queryClient.invalidateQueries({ queryKey: ['recipes'] })
      for (const [index, ingredient] of ingredients.entries()) {
        try {
          await addIngredient(keycloak.token, saved.id, ingredient)
          ingredientsForm.removeRow(ingredientsForm.rows[index].key)
        } catch (error) {
          const product = ingredientsForm.rows[index].product?.title
          const message = error instanceof Error ? error.message : 'Не удалось добавить ингредиент'
          setNotice(`Рецепт сохранён. ${product}: ${message}`)
          await queryClient.invalidateQueries({ queryKey: ['recipe', String(saved.id)] })
          return
        }
      }
      await queryClient.invalidateQueries({ queryKey: ['recipe', String(saved.id)] })
      if (!recipe) notify('Рецепт создан')
      navigate(`/recipes/${saved.id}`)
    } catch (error) {
      if (error instanceof Error && 'status' in error && error.status === 409) {
        setErrors({ title: 'Рецепт с таким названием уже существует' })
      } else {
        setNotice(error instanceof Error ? error.message : 'Ошибка сохранения. Попробуйте ещё раз.')
      }
    } finally {
      submitting.current = false
      setBusy(false)
    }
  }

  const author = keycloak.tokenParsed?.name || keycloak.tokenParsed?.preferred_username || 'Текущий пользователь'
  return <main className="recipe-editor-main">
      <h1>{recipe ? 'Редактирование рецепта' : 'Создание рецепта'}</h1>
      <form noValidate onSubmit={submit}>
        <div className="recipe-editor-grid">
          <RecipeFormInformation
            title={title}
            description={description}
            image={image}
            existingImageUrl={removedPhoto ? undefined : recipe?.image_url}
            showPhotoNotice={Boolean(recipe && (image || (removedPhoto && recipe.image_url)))}
            errors={errors}
            disabled={busy || Boolean(savedRecipe)}
            onTitleChange={value => {
              setTitle(value)
              setErrors(previous => ({ ...previous, title: undefined }))
            }}
            onDescriptionChange={value => {
              setDescription(value)
              setErrors(previous => ({ ...previous, description: undefined }))
            }}
            onPhotoChange={file => {
              setImage(file)
              setErrors(previous => ({ ...previous, image: validateRecipe(title, description, file).image }))
            }}
            onPhotoRemove={() => {
              setImage(undefined)
              setRemovedPhoto(true)
              setErrors(previous => ({ ...previous, image: undefined }))
            }}
          />
          <RecipeFormMetadata
            author={recipe ? '—' : author}
            creationDate={recipe ? '—' : new Date().toLocaleDateString('ru-RU')}
          />
          <IngredientsForm
            form={ingredientsForm}
            savedRows={savedRows}
            onAddRow={addIngredientRow}
            onDeleteRow={id => persistIngredient((token, recipeId) => deleteIngredient(token, recipeId, id))}
            disabled={busy}
            emptyError={missingIngredient ? 'Добавьте хотя бы один ингредиент' : undefined}
            className="recipe-editor-ingredients"
          />
        </div>

        <div className="recipe-editor-actions">
          <button type="submit" disabled={busy}>{busy ? 'Сохранение…' : savedRecipe ? 'Сохранить оставшиеся ингредиенты' : 'Сохранить'}</button>
          {!busy && <Link to={savedRecipe ? `/recipes/${savedRecipe.id}` : recipe ? `/recipes/${recipe.id}` : '/recipes'}>
            {savedRecipe ? 'Открыть рецепт' : 'Отмена'}
          </Link>}
        </div>
      </form>
      {notice && <div className="recipe-editor-notice" role="alert">{notice}</div>}
  </main>
}
