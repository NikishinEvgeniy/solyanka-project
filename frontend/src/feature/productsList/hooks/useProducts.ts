import { useQuery } from '@tanstack/react-query';
import { useKeycloak } from '@react-keycloak/web';
import { recipeApiBase } from '../../../library/api/recipeApiBase';

type ServerProduct = {
  id: number;
  title: string;
  image_url: string;
};

type ProductsResponse = {
  products: ServerProduct[];
};

const extractErrorMessage = async (response: Response): Promise<string> => {
  try {
    const body: { message?: string } = await response.json();
    return body.message ?? `HTTP ${response.status}`;
  } catch {
    return `HTTP ${response.status}`;
  }
};

export async function fetchProducts(token: string, signal: AbortSignal) {
  const response = await fetch(`${recipeApiBase}/api/v1/products`, {
    signal,
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!response.ok) {
    throw new Error(await extractErrorMessage(response));
  }

  const data = (await response.json()) as ProductsResponse;

  return data.products.map((item) => ({
    id: item.id,
    title: item.title,
    imageUrl: item.image_url,
  }));
}

export const useProducts = () => {
  const { keycloak } = useKeycloak();

  return useQuery({
    queryKey: ['products'],
    enabled: keycloak.authenticated && !!keycloak.token,
    queryFn: async ({ signal }) => {
      await keycloak.updateToken(30);
      const token = keycloak.token;
      if (!token) throw new Error('No token');

      return fetchProducts(token, signal);
    },
  });
};