import type { Ingredient } from './Ingredient';

export interface RecipeData {
    id: number;
    created_at?: string;
    author_id?: string;
    author?: string;
    title: string;
    description: string;
    image_url?: string;
    ingredients?: Ingredient[];
}
