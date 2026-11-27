package moex.com.tp_ivt_team4_2026.recipe.feature.edit.model;

public record RecipeEditRequestDto(
        Long id,
        String title,
        String description
) {
}