package moex.com.tp_ivt_team4_2026.ingredient.feature.edit.model;

import java.math.BigDecimal;

public record IngredientEditResponseDto(
        Long id,
        Long productId,
        BigDecimal amount,
        String unit
) {
}
