package moex.com.tp_ivt_team4_2026.recipe.feature.byid.model;

import java.time.OffsetDateTime;
import java.util.List;

public record RecipeDto(
        Long id,
        String title,
        String username,
        String imageUrl,
        String description,
        OffsetDateTime createdAt,
        List<IngredientCardDto> ingredients
) {
}