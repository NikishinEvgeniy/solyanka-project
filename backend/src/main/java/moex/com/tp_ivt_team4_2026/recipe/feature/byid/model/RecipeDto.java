package moex.com.tp_ivt_team4_2026.recipe.feature.byid.model;

import java.time.OffsetDateTime;
import java.util.List;
import java.util.UUID;

public record RecipeDto(
        Long id,
        String title,
        UUID authorId,
        String imageUrl,
        String description,
        OffsetDateTime createdAt,
        List<IngredientCardDto>ingredients
) {
}