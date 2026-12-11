import { recipeApiBase } from '../../../library/api/recipeApiBase';
import { useQuery } from '@tanstack/react-query';
import { useKeycloak } from '@react-keycloak/web';
import type { Recipe } from '../model/Recipe';

type ServerRecipe = {
  id: number;
  title: string;
  image_url: string;
};

type RecipesResponse = {
  recipes: ServerRecipe[] | null;
  last: boolean;
  totalPages: number;
};

type RecipePageRequest = {
  page: number;
  limit: number;
  title?: string;
  ingredients?: string[];
};

const extractErrorMessage = async (response: Response): Promise<string> => {
  try {
    const body: { message?: string } = await response.json();
    return body.message ?? `HTTP ${response.status}`;
  } catch {
    return `HTTP ${response.status}`;
  }
};

async function fetchRecipePage(
  token: string,
  { page, limit, title, ingredients = [] }: RecipePageRequest,
  signal?: AbortSignal,
) {
  const params = new URLSearchParams({ page: String(page), limit: String(limit) });
  if (title) params.set('title', title);
  for (const ingredient of ingredients) params.append('ingredients', ingredient);

  const response = await fetch(`${recipeApiBase}/api/v1/recipes?${params}`, {
    signal,
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!response.ok) {
    throw new Error(await extractErrorMessage(response));
  }

  const data = (await response.json()) as RecipesResponse;
  return {
    totalPages: data.totalPages,
    last: data.last,
    recipes: (data.recipes ?? []).map((item) => ({
      id: item.id,
      title: item.title,
      imageUrl: item.image_url,
    })),
  };
}

export async function fetchRecipes(token: string, signal?: AbortSignal) {
  const recipes: Recipe[] = [];
  for (let page = 0; ; page += 1) {
    const data = await fetchRecipePage(token, { page, limit: 100 }, signal);
    recipes.push(...data.recipes);
    if (data.last !== false) return recipes;
  }
}

function useRecipeListQuery<T>(
  queryKey: readonly unknown[],
  enabled: boolean,
  request: (token: string, signal: AbortSignal) => Promise<T>,
) {
  const { keycloak } = useKeycloak();

  return useQuery({
    queryKey: [...queryKey, keycloak.subject],
    enabled: enabled && keycloak.authenticated && !!keycloak.token,
    queryFn: async ({ signal }) => {
      await keycloak.updateToken(30);
      const token = keycloak.token;
      if (!token) throw new Error('No token');

      return request(token, signal);
    },
  });
}

export function useRecipes(enabled: boolean) {
  return useRecipeListQuery(['recipes', 'all'], enabled, fetchRecipes);
}

export function useRecipePage(params: RecipePageRequest, enabled: boolean) {
  return useRecipeListQuery(['recipes', 'page', params], enabled, (token, signal) =>
    fetchRecipePage(token, params, signal),
  );
}
