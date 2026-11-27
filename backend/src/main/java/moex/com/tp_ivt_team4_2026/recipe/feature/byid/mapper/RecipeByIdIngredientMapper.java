package moex.com.tp_ivt_team4_2026.recipe.feature.byid.mapper;

import moex.com.tp_ivt_team4_2026.ingredient.model.Ingredient;
import moex.com.tp_ivt_team4_2026.library.mapstruct.MapperConfiguration;
import moex.com.tp_ivt_team4_2026.recipe.feature.byid.model.IngredientCardDto;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(config = MapperConfiguration.class)
public interface RecipeByIdIngredientMapper {
    @Mapping(target = "title", source = "product.title")
    IngredientCardDto map(Ingredient ingredient);
}