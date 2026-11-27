package moex.com.tp_ivt_team4_2026.recipe.feature.list.mapper;

import java.util.ArrayList;
import java.util.List;
import javax.annotation.processing.Generated;
import moex.com.tp_ivt_team4_2026.library.paging.mapper.PagingMapper;
import moex.com.tp_ivt_team4_2026.library.paging.model.PageDataDto;
import moex.com.tp_ivt_team4_2026.model.RecipeCardResponseV1;
import moex.com.tp_ivt_team4_2026.model.RecipeListResponseV1;
import moex.com.tp_ivt_team4_2026.recipe.feature.list.model.RecipeCardDto;
import moex.com.tp_ivt_team4_2026.recipe.feature.list.model.RecipeListDto;
import moex.com.tp_ivt_team4_2026.recipe.model.Recipe;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-11-27T23:32:44+0300",
    comments = "version: 1.6.3, compiler: javac, environment: Java 22.0.2 (Eclipse Adoptium)"
)
@Component
public class RecipeListMapperImpl implements RecipeListMapper {

    @Autowired
    private PagingMapper pagingMapper;

    @Override
    public RecipeCardDto map(Recipe recipe) {
        if ( recipe == null ) {
            return null;
        }

        long id = 0L;
        String title = null;
        String imageUrl = null;

        if ( recipe.getId() != null ) {
            id = recipe.getId();
        }
        title = recipe.getTitle();
        imageUrl = recipe.getImageUrl();

        RecipeCardDto recipeCardDto = new RecipeCardDto( id, title, imageUrl );

        return recipeCardDto;
    }

    @Override
    public RecipeCardResponseV1 map(RecipeCardDto recipeCardDto) {
        if ( recipeCardDto == null ) {
            return null;
        }

        RecipeCardResponseV1 recipeCardResponseV1 = new RecipeCardResponseV1();

        recipeCardResponseV1.setId( recipeCardDto.id() );
        recipeCardResponseV1.setTitle( recipeCardDto.title() );
        recipeCardResponseV1.setImageUrl( recipeCardDto.imageUrl() );

        return recipeCardResponseV1;
    }

    @Override
    public List<RecipeCardDto> map(List<Recipe> recipes) {
        if ( recipes == null ) {
            return null;
        }

        List<RecipeCardDto> list = new ArrayList<RecipeCardDto>( recipes.size() );
        for ( Recipe recipe : recipes ) {
            list.add( map( recipe ) );
        }

        return list;
    }

    @Override
    public RecipeListResponseV1 map(RecipeListDto dto) {
        if ( dto == null ) {
            return null;
        }

        RecipeListResponseV1 recipeListResponseV1 = new RecipeListResponseV1();

        recipeListResponseV1.setPage( dtoPageDataPage( dto ) );
        recipeListResponseV1.setSize( dtoPageDataSize( dto ) );
        recipeListResponseV1.setTotalElements( dtoPageDataTotalElements( dto ) );
        recipeListResponseV1.setTotalPages( dtoPageDataTotalPages( dto ) );
        recipeListResponseV1.setLast( dtoPageDataLast( dto ) );
        recipeListResponseV1.setRecipes( recipeCardDtoListToRecipeCardResponseV1List( dto.recipes() ) );

        return recipeListResponseV1;
    }

    @Override
    public RecipeListDto map(Page<Recipe> recipes) {
        if ( recipes == null ) {
            return null;
        }

        List<RecipeCardDto> recipes1 = null;
        PageDataDto pageData = null;

        if ( recipes.hasContent() ) {
            recipes1 = map( recipes.getContent() );
        }
        pageData = pagingMapper.map( recipes );

        RecipeListDto recipeListDto = new RecipeListDto( recipes1, pageData );

        return recipeListDto;
    }

    private Integer dtoPageDataPage(RecipeListDto recipeListDto) {
        PageDataDto pageData = recipeListDto.pageData();
        if ( pageData == null ) {
            return null;
        }
        return pageData.page();
    }

    private Integer dtoPageDataSize(RecipeListDto recipeListDto) {
        PageDataDto pageData = recipeListDto.pageData();
        if ( pageData == null ) {
            return null;
        }
        return pageData.size();
    }

    private Long dtoPageDataTotalElements(RecipeListDto recipeListDto) {
        PageDataDto pageData = recipeListDto.pageData();
        if ( pageData == null ) {
            return null;
        }
        return pageData.totalElements();
    }

    private Integer dtoPageDataTotalPages(RecipeListDto recipeListDto) {
        PageDataDto pageData = recipeListDto.pageData();
        if ( pageData == null ) {
            return null;
        }
        return pageData.totalPages();
    }

    private Boolean dtoPageDataLast(RecipeListDto recipeListDto) {
        PageDataDto pageData = recipeListDto.pageData();
        if ( pageData == null ) {
            return null;
        }
        return pageData.last();
    }

    protected List<RecipeCardResponseV1> recipeCardDtoListToRecipeCardResponseV1List(List<RecipeCardDto> list) {
        if ( list == null ) {
            return null;
        }

        List<RecipeCardResponseV1> list1 = new ArrayList<RecipeCardResponseV1>( list.size() );
        for ( RecipeCardDto recipeCardDto : list ) {
            list1.add( map( recipeCardDto ) );
        }

        return list1;
    }
}
