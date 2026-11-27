import type { Ingredient } from './Ingredient';

export interface RecipeData {
    id: number;
    title: string;
    description: string;
    image_url?: string;
    ingredients?: Ingredient[];
}
