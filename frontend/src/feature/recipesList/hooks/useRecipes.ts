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
  authorId?: string;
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
  { page, limit, title, authorId, ingredients = [] }: RecipePageRequest,
  signal?: AbortSignal,
) {
  const params = new URLSearchParams({ page: String(page), limit: String(limit) });
  if (title) params.set('title', title);
  if (authorId) params.set('author_id', authorId);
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

export async function fetchRecipes(token: string, signal?: AbortSignal, authorId?: string) {
  const recipes: Recipe[] = [];
  for (let page = 0; ; page += 1) {
    const data = await fetchRecipePage(token, { page, limit: 100, authorId }, signal);
    recipes.push(...data.recipes);
    if (data.last !== false) return recipes;
  }
}

export function useRecipePage(params: Omit<RecipePageRequest, 'authorId'>, enabled: boolean, mine: boolean) {
  const { keycloak } = useKeycloak();
  const authorId = mine ? keycloak.subject : undefined;
  const filters = { ...params, authorId };

  return useQuery({
    queryKey: ['recipes', 'page', mine, filters, keycloak.subject],
    enabled: enabled && keycloak.authenticated && !!keycloak.token && (!mine || !!authorId),
    queryFn: async ({ signal }) => {
      await keycloak.updateToken(30);
      const token = keycloak.token;
      if (!token) throw new Error('No token');

      if (mine && !authorId) throw new Error('No author ID');
      return fetchRecipePage(token, filters, signal);
    },
  });
}
