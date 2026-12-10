package moex.com.tp_ivt_team4_2026.recipe.feature.list.mapper;

import moex.com.tp_ivt_team4_2026.library.mapstruct.MapperConfiguration;
import moex.com.tp_ivt_team4_2026.library.paging.mapper.PagingMapper;
import moex.com.tp_ivt_team4_2026.model.RecipeCardResponseV1;
import moex.com.tp_ivt_team4_2026.model.RecipeListResponseV1;
import moex.com.tp_ivt_team4_2026.recipe.feature.list.model.RecipeCardDto;
import moex.com.tp_ivt_team4_2026.recipe.feature.list.model.RecipeFilterContextDto;
import moex.com.tp_ivt_team4_2026.recipe.feature.list.model.RecipeListDto;
import moex.com.tp_ivt_team4_2026.recipe.model.Recipe;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.Named;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;
import java.util.UUID;

/**
 * <center><b>Класс преобразователь</b></center>
 * <p>
 *  Данный класс преобразует данные внутри функционала "Получение списка рецептов".
 * </p>
 *
 * @author evgeniy
 * @since 11/11/26
 */
@Mapper(config = MapperConfiguration.class,
        uses = PagingMapper.class)
public interface RecipeListMapper {

    RecipeCardDto map(Recipe recipe);

    RecipeCardResponseV1 map(RecipeCardDto recipeCardDto);

    List<RecipeCardDto> map(List<Recipe> recipes);

    @Mapping(target = "page",          source = "pageData.page")
    @Mapping(target = "size",          source = "pageData.size")
    @Mapping(target = "totalElements", source = "pageData.totalElements")
    @Mapping(target = "totalPages",    source = "pageData.totalPages")
    @Mapping(target = "last",          source = "pageData.last")
    RecipeListResponseV1 map(RecipeListDto dto);

    @Mapping(target = "recipes", source = "recipes.content")
    @Mapping(target = "pageData", source = ".")
    RecipeListDto map(Page<Recipe> recipes);

    RecipeFilterContextDto map(Pageable pageable, String title, UUID authorId, List<String> products);
}