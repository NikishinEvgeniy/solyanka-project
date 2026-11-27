package moex.com.tp_ivt_team4_2026.ingredient.feature.additional.mapper;

import moex.com.tp_ivt_team4_2026.ingredient.feature.additional.model.IngredientAdditionalRequestDto;
import moex.com.tp_ivt_team4_2026.ingredient.feature.additional.model.IngredientAdditionalResponseDto;
import moex.com.tp_ivt_team4_2026.ingredient.model.Ingredient;
import moex.com.tp_ivt_team4_2026.library.mapstruct.MapperConfiguration;
import moex.com.tp_ivt_team4_2026.model.AddIngredientResponseV1;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.math.BigDecimal;

@Mapper(config = MapperConfiguration.class)
public interface IngredientAdditionalMapper {

    IngredientAdditionalRequestDto map(Long recipeId, Long productId, BigDecimal amount, String unit);

    IngredientAdditionalResponseDto map(String message);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "recipe.id", source = "recipeId")
    @Mapping(target = "product.id", source = "productId")
    Ingredient map(IngredientAdditionalRequestDto dto);

    AddIngredientResponseV1 map(IngredientAdditionalResponseDto dto);
}