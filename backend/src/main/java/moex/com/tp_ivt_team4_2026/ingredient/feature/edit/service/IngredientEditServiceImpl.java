package moex.com.tp_ivt_team4_2026.ingredient.feature.edit.service;

import lombok.RequiredArgsConstructor;

import moex.com.tp_ivt_team4_2026.ingredient.feature.edit.mapper.IngredientEditMapper;
import moex.com.tp_ivt_team4_2026.ingredient.feature.edit.model.IngredientEditRequestDto;
import moex.com.tp_ivt_team4_2026.ingredient.feature.edit.model.IngredientEditResponseDto;
import moex.com.tp_ivt_team4_2026.ingredient.feature.edit.repository.IngredientEditRepository;
import moex.com.tp_ivt_team4_2026.ingredient.model.Ingredient;
import moex.com.tp_ivt_team4_2026.library.exception.ingredient.IngredientNotFoundException;
import moex.com.tp_ivt_team4_2026.product.model.Product;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service

@RequiredArgsConstructor
public class IngredientEditServiceImpl implements IngredientEditService {
    private final IngredientEditRepository ingredientEditRepository;
    private final IngredientEditMapper ingredientEditMapper;

    @Override
    @Transactional
    public IngredientEditResponseDto handle(IngredientEditRequestDto ingredientEditRequestDto){
        Ingredient ingredient = ingredientEditRepository.findById(ingredientEditRequestDto.id())
                .orElseThrow(() -> new IngredientNotFoundException(ingredientEditRequestDto.id()));
        ingredientEditMapper.updateEntityFromDto(ingredientEditRequestDto, ingredient);

        Ingredient saved = ingredientEditRepository.save(ingredient);
        return ingredientEditMapper.map(saved);
    }
}
