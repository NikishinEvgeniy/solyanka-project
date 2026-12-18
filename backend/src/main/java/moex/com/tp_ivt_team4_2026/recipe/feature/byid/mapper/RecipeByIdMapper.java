package moex.com.tp_ivt_team4_2026.recipe.feature.byid.mapper;

import moex.com.tp_ivt_team4_2026.library.mapstruct.MapperConfiguration;
import moex.com.tp_ivt_team4_2026.library.security.author.byid.model.AuthorProfile;
import moex.com.tp_ivt_team4_2026.model.RecipeByIdResponseV1;
import moex.com.tp_ivt_team4_2026.recipe.feature.byid.model.RecipeDto;
import moex.com.tp_ivt_team4_2026.recipe.model.Recipe;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(config = MapperConfiguration.class, uses = RecipeByIdIngredientMapper.class)
public interface RecipeByIdMapper {
    @Mapping(target = "username", source = "authorProfile.name")
    RecipeDto map(Recipe recipe, AuthorProfile authorProfile);

    @Mapping(target = "author", source = "username")
    RecipeByIdResponseV1 map(RecipeDto recipeDto);
}