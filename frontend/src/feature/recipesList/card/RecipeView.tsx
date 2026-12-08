// recipesList/card/RecipeView.tsx
import { Link, useLocation } from 'react-router-dom'
import type { Recipe } from '../model/Recipe'
import RecipeImage from '../../recipe/card/RecipeImage'

type RecipeViewProps = {
  recipe: Recipe
}

export function RecipeView({ recipe }: RecipeViewProps) {
  const { pathname } = useLocation()
  const linkProps = { to: `/recipes/${recipe.id}`, state: { fromList: pathname } }
  return (
    <article className="recipe-card-list">
      <h2 className="recipe-card-list-title">
        <Link {...linkProps}>{recipe.title}</Link>
      </h2>
      <Link {...linkProps} className="recipe-image-wrapper" aria-label={recipe.title}>
        <RecipeImage src={recipe.imageUrl} title={recipe.title} lazy />
      </Link>
    </article>
  )
}
