package moex.com.tp_ivt_team4_2026.ingredient.feature.edit.service;

import moex.com.tp_ivt_team4_2026.ingredient.feature.edit.model.IngredientEditRequestDto;
import moex.com.tp_ivt_team4_2026.ingredient.feature.edit.model.IngredientEditResponseDto;

public interface IngredientEditService {
    IngredientEditResponseDto handle(Long recipeId, Long id, IngredientEditRequestDto ingredientEditRequestDto);
}
