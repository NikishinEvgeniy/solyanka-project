import Header from '../header/Header'
import Footer from '../footer/Footer'
import RecipeFormContent, { type RecipeFormContentProps } from './page/RecipeFormContent'
import './RecipeForm.css'

export default function RecipeForm(props: RecipeFormContentProps) {
  return (
    <div className="recipe-editor">
      <Header />
      <RecipeFormContent {...props} />
      <Footer />
    </div>
  )
}
