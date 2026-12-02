import RecipeActions from '../card/RecipeActions.tsx';
import RecipeCard from '../card/RecipeCard.tsx';
import RecipeDescription from '../card/RecipeDescription.tsx';
import { useRecipe } from '../hooks/useRecipe';
import RecipesNotFound from '../RecipesNotFound';
import tomatoImage from '../../../assets/images/error-leaves.svg';

type Props = { id?: string };

const RecipePageContent = ({ id }: Props) => {
    const { data: recipe, isPending, isError, refetch } = useRecipe(id);

    if (isPending) return <main className="recipe-main">Загрузка...</main>;

    if (isError) {
        return (
            <main className="recipe-load-error">
                <section className="recipe-load-error-band" role="alert">
                    <img src={tomatoImage} alt="" />
                    <div>
                        <h1>Что-то пошло не так</h1>
                        <p>Попробуйте пока что приготовить<br />хотя бы бутерброд</p>
                        <button type="button" onClick={() => void refetch()}>Попробовать снова</button>
                    </div>
                </section>
            </main>
        );
    }

    if (!recipe) return <main className="recipe-missing-main"><RecipesNotFound /></main>;

    return (
        <main className="recipe-main">
            <RecipeActions recipeId={Number(id)} />
            <RecipeCard recipe={recipe} />
            <RecipeDescription recipe={recipe} />
        </main>
    );
};

export default RecipePageContent;
