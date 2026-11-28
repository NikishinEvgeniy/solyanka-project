package moex.com.tp_ivt_team4_2026.recipe.feature.byid.mapper;

import moex.com.tp_ivt_team4_2026.library.mapstruct.MapperConfiguration;
import moex.com.tp_ivt_team4_2026.model.RecipeByIdResponseV1;
import moex.com.tp_ivt_team4_2026.recipe.feature.byid.model.RecipeDto;
import moex.com.tp_ivt_team4_2026.recipe.model.Recipe;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.time.OffsetDateTime;
import java.util.Date;

@Mapper(config = MapperConfiguration.class, uses = RecipeByIdIngredientMapper.class)
public interface RecipeByIdMapper {

    @Mapping(target = "username", ignore = true)
    RecipeDto map(Recipe recipe);

    RecipeDto map(String username, RecipeDto recipeDto);

    RecipeByIdResponseV1 map(RecipeDto recipeDto);
}