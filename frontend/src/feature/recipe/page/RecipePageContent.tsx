import { useQuery } from '@tanstack/react-query';
import { useKeycloak } from '@react-keycloak/web';
import RecipeActions from '../card/RecipeActions.tsx';
import RecipeCard from '../card/RecipeCard.tsx';
import RecipeDescription from '../card/RecipeDescription.tsx';
import { useRecipe } from '../hooks/useRecipe';
import { fetchRecipes } from '../../recipesList/hooks/useRecipes';
import RecipesNotFound from '../RecipesNotFound';
import ServerLoadError from '../../../library/feedback/ServerLoadError';

type Props = { id?: string };

const RecipePageContent = ({ id }: Props) => {
    const { keycloak } = useKeycloak();
    const { data: recipe, isPending, isError, refetch } = useRecipe(id);
    const userId = keycloak.authenticated ? keycloak.subject : undefined;
    const isModerator = Boolean(keycloak.authenticated && keycloak.hasRealmRole('moderator'));
    const { data: ownRecipes } = useQuery({
        queryKey: ['recipes', 'owned', userId],
        enabled: Boolean(userId && recipe && !recipe.author_id && !isModerator),
        queryFn: async ({ signal }) => {
            await keycloak.updateToken(30);
            if (!keycloak.token || !userId || keycloak.subject !== userId) {
                throw new Error('No active user session');
            }
            return fetchRecipes(keycloak.token, signal, userId);
        },
    });

    if (isPending) return <main className="recipe-main">Загрузка...</main>;

    if (isError) {
        return (
            <main className="recipe-load-error">
                <ServerLoadError onRetry={() => void refetch()} />
            </main>
        );
    }

    if (!recipe) return <main className="recipe-missing-main"><RecipesNotFound /></main>;

    const isOwner = recipe.author_id
        ? userId === recipe.author_id
        : Boolean(userId && ownRecipes?.some(item => item.id === recipe.id));
    const canManage = isModerator || isOwner;

    return (
        <main className="recipe-main">
            <RecipeActions recipeId={recipe.id} canManage={canManage} />
            <RecipeCard recipe={recipe} />
            <RecipeDescription recipe={recipe} />
        </main>
    );
};

export default RecipePageContent;
