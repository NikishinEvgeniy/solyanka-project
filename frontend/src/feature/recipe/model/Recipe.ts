import type { Ingredient } from './Ingredient';

export interface RecipeData {
    id: number;
    author_id?: string;
    title: string;
    description: string;
    image_url?: string;
    ingredients?: Ingredient[];
}
