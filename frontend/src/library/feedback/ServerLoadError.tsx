import tomatoImage from '../../assets/images/error-leaves.svg'
import '../../feature/recipesList/RecipesListPage.css'

export default function ServerLoadError({ onRetry }: { onRetry: () => void }) {
  return (
    <section className="catalog-error-band" role="alert">
      <img src={tomatoImage} alt="" />
      <div>
        <h1>Что-то пошло не так</h1>
        <p>Попробуйте пока что приготовить<br />хотя-бы бутерброд</p>
        <button id="server-load-retry" type="button" onClick={onRetry}>Попробовать снова</button>
      </div>
    </section>
  )
}
