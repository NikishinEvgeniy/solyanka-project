import { formatDate } from '../../../library/formatDate'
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
import { useIngredientActions } from '../../ingredients-form/hooks/useIngredientActions'
import type { RecipeData } from '../../recipe/model/Recipe'

import { IngredientsForm, useIngredientsForm } from '../../ingredients-form'

type SavedRecipe = Pick<RecipeData, 'id' | 'created_at'>

export type RecipeFormContentProps = {
  recipe?: RecipeData
  onSave: (token: string, title: string, description: string, image: File | undefined) => Promise<SavedRecipe>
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
  const [savedRecipe, setSavedRecipe] = useState<SavedRecipe>()
  const [draftCreatedAt] = useState(() => Date.now())
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState('')
  const [missingIngredient, setMissingIngredient] = useState(false)
  const submittingRef = useRef(false)
  const [removedPhoto, setRemovedPhoto] = useState(false)
  const ingredientsForm = useIngredientsForm()
  const { saveIngredientRow, deleteIngredientRow } = useIngredientActions(recipe?.id, { submittingRef, setBusy, setNotice })

  const savedRows = recipe && (recipe.ingredients ?? []).map(item => ({
    key: `saved-${item.id}`,
    ingredientId: item.id,
    product: { title: item.title },
    amount: String(item.amount),
    unit: item.unit,
  }))

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submittingRef.current || !keycloak.authenticated) return
    setNotice('')
    const validation = validateRecipe(title, description, image)
    setErrors(validation)
    const ingredientsValid = Boolean(recipe) || ingredientsForm.validate()
    const needsIngredient = savedRows ? savedRows.length === 0 : !savedRecipe && ingredientsForm.rows.length === 0
    setMissingIngredient(needsIngredient)
    if (Object.keys(validation).length > 0 || !ingredientsValid || needsIngredient) return
    submittingRef.current = true
    setBusy(true)
    let recipeSaved = false
    try {
      await keycloak.updateToken(30)
      if (!keycloak.token) {
        setNotice('Сессия истекла. Войдите снова')
        return
      }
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
      recipeSaved = true
      setSavedRecipe(saved)
      if (saved.created_at) {
        queryClient.setQueryData(['recipeCreatedAt', saved.id], saved.created_at)
      }
      for (const [index, ingredient] of ingredients.entries()) {
        try {
          await addIngredient(keycloak.token, saved.id, ingredient)
          ingredientsForm.removeRow(ingredientsForm.rows[index].key)
        } catch (error) {
          const product = ingredientsForm.rows[index].product?.title
          const message = error instanceof Error && !(error instanceof TypeError) ? error.message : 'Не удалось добавить ингредиент'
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
        const clientError = error instanceof Error && 'status' in error &&
          typeof error.status === 'number' && error.status >= 400 && error.status < 500
        setNotice(clientError ? error.message : 'Ошибка сохранения')
      }
    } finally {
      if (recipeSaved) void queryClient.invalidateQueries({ queryKey: ['recipes'] })
      submittingRef.current = false
      setBusy(false)
    }
  }

  const cachedCreatedAt = recipe && queryClient.getQueryData<string>(['recipeCreatedAt', recipe.id])
  const author = recipe
    ? recipe.author?.trim() || '—'
    : keycloak.tokenParsed?.preferred_username?.trim() || keycloak.tokenParsed?.name?.trim() || 'Текущий пользователь'
  const creationDate = recipe
    ? formatDate(recipe.created_at ?? cachedCreatedAt)
    : formatDate(savedRecipe?.created_at ?? draftCreatedAt)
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
            author={author}
            creationDate={creationDate}
          />
          <IngredientsForm
            form={ingredientsForm}
            savedRows={savedRows}
            onSaveRow={saveIngredientRow}
            onDeleteRow={async id => {
              if ((savedRows?.length ?? 0) <= 1) {
                setNotice('В рецепте должен остаться хотя бы один ингредиент')
                return false
              }
              return deleteIngredientRow(id)
            }}
            disabled={busy}
            emptyError={missingIngredient ? 'Добавьте хотя бы один ингредиент' : undefined}
            className="recipe-editor-ingredients"
          />
        </div>

        <div className="recipe-editor-actions">
          <button id="recipe-save" type="submit" disabled={busy}>{busy ? 'Сохранение…' : savedRecipe ? 'Сохранить оставшиеся ингредиенты' : 'Сохранить'}</button>
          {!busy && <Link id={savedRecipe ? "recipe-open" : "recipe-cancel"} to={savedRecipe ? `/recipes/${savedRecipe.id}` : recipe ? `/recipes/${recipe.id}` : '/recipes'}>
            {savedRecipe ? 'Открыть рецепт' : 'Отмена'}
          </Link>}
        </div>
      </form>
      {notice && <div className="recipe-editor-notice" role="alert">{notice}</div>}
  </main>
}
