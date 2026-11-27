// recipesList/card/RecipeView.tsx
import { Link } from 'react-router-dom'
import type { Recipe } from '../model/Recipe'
import RecipeImage from '../../recipe/card/RecipeImage'

type RecipeViewProps = {
  recipe: Recipe
}

export function RecipeView({ recipe }: RecipeViewProps) {
  return (
    <article className="recipe-card-list">
      <h2 className="recipe-card-list-title">
        <Link to={`/recipes/${recipe.id}`}>{recipe.title}</Link>
      </h2>
      <Link to={`/recipes/${recipe.id}`} className="recipe-image-wrapper" aria-label={recipe.title}>
        <RecipeImage src={recipe.imageUrl} title={recipe.title} lazy />
      </Link>
    </article>
  )
}
