package moex.com.tp_ivt_team4_2026.recipe.feature.list.mapper;

import moex.com.tp_ivt_team4_2026.library.paging.model.PageDataDto;
import org.springframework.data.domain.Page;

public interface RecipeListMapperLibrary {
    PageDataDto map(Page<?> page);
}
