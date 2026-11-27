package moex.com.tp_ivt_team4_2026.ingredient.feature.edit.mapper;

import moex.com.tp_ivt_team4_2026.ingredient.feature.additional.model.IngredientAdditionalRequestDto;
import moex.com.tp_ivt_team4_2026.ingredient.feature.edit.model.IngredientEditRequestDto;
import moex.com.tp_ivt_team4_2026.ingredient.feature.edit.model.IngredientEditResponseDto;
import moex.com.tp_ivt_team4_2026.ingredient.model.Ingredient;
import moex.com.tp_ivt_team4_2026.library.mapstruct.MapperConfiguration;
import moex.com.tp_ivt_team4_2026.model.EditIngredientRequestV1;
import moex.com.tp_ivt_team4_2026.model.EditIngredientResponseV1;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;

import java.math.BigDecimal;

@Mapper(config = MapperConfiguration.class)
public interface IngredientEditMapper {
    IngredientEditRequestDto map(EditIngredientRequestV1 editIngredientRequestV1);

    IngredientEditResponseDto map(Ingredient ingredient);

    @Mapping(target = "id", ignore = true)
    Ingredient map(IngredientAdditionalRequestDto ingredientAdditionalRequestDto);

    EditIngredientResponseV1 map(IngredientEditResponseDto ingredientEditResponseDto);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "recipeId", ignore = true)
    void updateEntityFromDto(IngredientEditRequestDto dto, @MappingTarget Ingredient ingredient);
}
