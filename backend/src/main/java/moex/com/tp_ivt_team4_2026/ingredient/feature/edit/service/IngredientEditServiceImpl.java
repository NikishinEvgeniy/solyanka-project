package moex.com.tp_ivt_team4_2026.ingredient.feature.edit.service;

import lombok.RequiredArgsConstructor;

import moex.com.tp_ivt_team4_2026.ingredient.feature.edit.mapper.IngredientEditMapper;
import moex.com.tp_ivt_team4_2026.ingredient.feature.edit.model.IngredientEditRequestDto;
import moex.com.tp_ivt_team4_2026.ingredient.feature.edit.model.IngredientEditResponseDto;
import moex.com.tp_ivt_team4_2026.ingredient.feature.edit.repository.IngredientEditRepository;
import moex.com.tp_ivt_team4_2026.ingredient.model.Ingredient;
import moex.com.tp_ivt_team4_2026.library.exception.ingredient.IngredientNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
@RequiredArgsConstructor
public class IngredientEditServiceImpl implements IngredientEditService {
    private final IngredientEditRepository ingredientEditRepository;
    private final IngredientEditMapper ingredientEditMapper;

    @Override
    public IngredientEditResponseDto handle(Long recipeId, Long id, IngredientEditRequestDto ingredientEditRequestDto){
        Ingredient ingredient = ingredientEditRepository.findById(id)
                .orElseThrow(() -> new IngredientNotFoundException(id));
        ingredientEditMapper.updateEntityFromDto(ingredientEditRequestDto, ingredient);
        Ingredient saved = ingredientEditRepository.save(ingredient);
        return ingredientEditMapper.map(saved);
    }
}
