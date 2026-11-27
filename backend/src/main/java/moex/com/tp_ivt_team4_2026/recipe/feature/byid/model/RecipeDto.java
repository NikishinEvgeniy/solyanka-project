package moex.com.tp_ivt_team4_2026.recipe.feature.byid.model;

import java.util.List;

public record RecipeDto(
        Long id,
        String title,
        String imageUrl,
        String description,
        List<IngredientCardDto>ingredients
) {
}