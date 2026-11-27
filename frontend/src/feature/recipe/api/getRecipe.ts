import type { RecipeData } from '../model/Recipe';
import { recipeApiBase } from '../../../library/api/recipeApiBase';

type ErrorResponseV1 = { message: string };

const extractErrorMessage = async (response: Response): Promise<string> => {
    try {
        const body: Partial<ErrorResponseV1> = await response.json();
        return body.message ?? `HTTP ${response.status}`;
    } catch {
        return `HTTP ${response.status}`;
    }
};

export const getRecipe = async (id: string, token: string, signal: AbortSignal): Promise<RecipeData | null> => {
    const response = await fetch(`${recipeApiBase}/api/v1/recipes/${id}`, {
        signal,
        headers: { Authorization: `Bearer ${token}` },
    });
    if (response.status === 404) return null;
    if (!response.ok) {
        throw new Error(await extractErrorMessage(response));
    }
    return response.json() as Promise<RecipeData>;
};
