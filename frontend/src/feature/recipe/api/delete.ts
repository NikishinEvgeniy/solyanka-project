import { recipeApiBase } from '../../../library/api/recipeApiBase';

export const deleteRecipe = async (id: number, token: string): Promise<void> => {
    const res = await fetch(`${recipeApiBase}/api/v1/recipes/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error(`Delete failed: ${res.status}`);
};