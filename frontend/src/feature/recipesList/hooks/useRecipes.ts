import { recipeApiBase } from '../../../library/api/recipeApiBase';
import { useQuery } from '@tanstack/react-query';
import { useKeycloak } from '@react-keycloak/web';

type ServerRecipe = {
  id: number;
  title: string;
  author_id?: string;
  author_name?: string;
  image_url: string;
};

type RecipesResponse = {
  recipes: ServerRecipe[];
  last: boolean;
};

const extractErrorMessage = async (response: Response): Promise<string> => {
  try {
    const body: { message?: string } = await response.json();
    return body.message ?? `HTTP ${response.status}`;
  } catch {
    return `HTTP ${response.status}`;
  }
};

export async function fetchRecipes(token: string, signal?: AbortSignal) {
  const recipes: ServerRecipe[] = [];
  for (let page = 0; ; page += 1) {
    const response = await fetch(`${recipeApiBase}/api/v1/recipes?page=${page}&limit=100`, {
      signal,
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!response.ok) {
      throw new Error(await extractErrorMessage(response));
    }

    const data = (await response.json()) as RecipesResponse;
    recipes.push(...data.recipes);
    if (data.last !== false) break;
  }

  return recipes.map((item) => ({
    id: item.id,
    title: item.title,
    authorId: item.author_id,
    authorName: item.author_name,
    imageUrl: item.image_url,
  }));
}

export const useRecipes = () => {
  const { keycloak } = useKeycloak();

  return useQuery({
    queryKey: ['recipes'],
    enabled: keycloak.authenticated && !!keycloak.token,
    queryFn: async ({ signal }) => {
      await keycloak.updateToken(30);
      const token = keycloak.token;
      if (!token) throw new Error('No token');

      return fetchRecipes(token, signal);
    },
  });
};
