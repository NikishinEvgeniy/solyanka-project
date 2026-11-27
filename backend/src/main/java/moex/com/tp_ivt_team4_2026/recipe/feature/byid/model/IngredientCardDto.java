package moex.com.tp_ivt_team4_2026.recipe.feature.byid.model;

import java.math.BigDecimal;

public record IngredientCardDto(
        Long id,
        String unit,
        String title,
        BigDecimal amount
) {
}