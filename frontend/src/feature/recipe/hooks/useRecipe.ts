import { useQuery } from '@tanstack/react-query';
import { useKeycloak } from '@react-keycloak/web';
import { getRecipe } from '../api/getRecipe';

export const useRecipe = (id?: string) => {
    const { keycloak } = useKeycloak();

    return useQuery({
        queryKey: ['recipe', id],
        enabled: !!id && keycloak.authenticated && !!keycloak.token,
        queryFn: async ({ signal }) => {
            await keycloak.updateToken(30);

            const token = keycloak.token;
            if (!token) throw new Error('No token');
            if (!id) throw new Error('No recipe ID');
            return getRecipe(id, token, signal);
        },
    });
};
