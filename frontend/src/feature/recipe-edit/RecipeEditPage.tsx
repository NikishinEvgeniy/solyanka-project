import ServerLoadError from '../../library/feedback/ServerLoadError'
import CatalogLayout from '../recipesList/CatalogLayout'
import { useParams } from 'react-router-dom'
import { useKeycloak } from '@react-keycloak/web'
import { useRecipe } from '../recipe/hooks/useRecipe'
import RecipeForm from '../recipe-form/RecipeForm'
import { editRecipe } from './recipeEditApi'
export default function RecipeEditPage() {
  const { id = '' } = useParams()
  const { keycloak, initialized } = useKeycloak()
  if (!initialized) return <p role="status">Проверка авторизации…</p>
  if (!keycloak.authenticated) return <main><p>Для редактирования рецепта необходимо войти</p>
    <button id="recipe-edit-login" onClick={() => void keycloak.login({ redirectUri: window.location.href })}>Войти</button></main>
  return <LoadedEditor key={id} id={id} />
}
function LoadedEditor({ id }: { id: string }) {
  const { data, isLoading, isError, refetch } = useRecipe(id)
  if (isLoading) return <CatalogLayout><main role="status">Загрузка рецепта…</main></CatalogLayout>
  const loadError = isError && <div className="catalog-error"><ServerLoadError onRetry={() => void refetch()} /></div>
  if (isError && !data) return <CatalogLayout>{loadError}</CatalogLayout>
  if (!data) return <p role="alert">Рецепт не найден</p>
  return <>
    {loadError}
    <RecipeForm recipe={data} onSave={(token, title, description, image) =>
      editRecipe(token, id, title, description, image)} />
  </>
}
