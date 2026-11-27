package moex.com.tp_ivt_team4_2026.recipe.feature.byid.mapper;

import java.util.ArrayList;
import java.util.List;
import javax.annotation.processing.Generated;
import moex.com.tp_ivt_team4_2026.ingredient.model.Ingredient;
import moex.com.tp_ivt_team4_2026.model.RecipeByIdResponseV1;
import moex.com.tp_ivt_team4_2026.recipe.feature.byid.model.IngredientCardDto;
import moex.com.tp_ivt_team4_2026.recipe.feature.byid.model.RecipeDto;
import moex.com.tp_ivt_team4_2026.recipe.model.Recipe;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-11-27T23:32:44+0300",
    comments = "version: 1.6.3, compiler: javac, environment: Java 22.0.2 (Eclipse Adoptium)"
)
@Component
public class RecipeByIdMapperImpl implements RecipeByIdMapper {

    @Autowired
    private RecipeByIdIngredientMapper recipeByIdIngredientMapper;

    @Override
    public RecipeDto map(Recipe recipe) {
        if ( recipe == null ) {
            return null;
        }

        Long id = null;
        String title = null;
        String imageUrl = null;
        String description = null;
        List<IngredientCardDto> ingredients = null;

        id = recipe.getId();
        title = recipe.getTitle();
        imageUrl = recipe.getImageUrl();
        description = recipe.getDescription();
        ingredients = ingredientListToIngredientCardDtoList( recipe.getIngredients() );

        RecipeDto recipeDto = new RecipeDto( id, title, imageUrl, description, ingredients );

        return recipeDto;
    }

    @Override
    public RecipeByIdResponseV1 map(RecipeDto recipeDto) {
        if ( recipeDto == null ) {
            return null;
        }

        RecipeByIdResponseV1 recipeByIdResponseV1 = new RecipeByIdResponseV1();

        recipeByIdResponseV1.setId( recipeDto.id() );
        recipeByIdResponseV1.setTitle( recipeDto.title() );
        recipeByIdResponseV1.setImageUrl( recipeDto.imageUrl() );
        recipeByIdResponseV1.setDescription( recipeDto.description() );
        recipeByIdResponseV1.setIngredients( ingredientCardDtoListToIngredientCardDtoList( recipeDto.ingredients() ) );

        return recipeByIdResponseV1;
    }

    protected List<IngredientCardDto> ingredientListToIngredientCardDtoList(List<Ingredient> list) {
        if ( list == null ) {
            return null;
        }

        List<IngredientCardDto> list1 = new ArrayList<IngredientCardDto>( list.size() );
        for ( Ingredient ingredient : list ) {
            list1.add( recipeByIdIngredientMapper.map( ingredient ) );
        }

        return list1;
    }

    protected moex.com.tp_ivt_team4_2026.model.IngredientCardDto ingredientCardDtoToIngredientCardDto(IngredientCardDto ingredientCardDto) {
        if ( ingredientCardDto == null ) {
            return null;
        }

        moex.com.tp_ivt_team4_2026.model.IngredientCardDto ingredientCardDto1 = new moex.com.tp_ivt_team4_2026.model.IngredientCardDto();

        ingredientCardDto1.setId( ingredientCardDto.id() );
        ingredientCardDto1.setUnit( ingredientCardDto.unit() );
        ingredientCardDto1.setTitle( ingredientCardDto.title() );
        ingredientCardDto1.setAmount( ingredientCardDto.amount() );

        return ingredientCardDto1;
    }

    protected List<moex.com.tp_ivt_team4_2026.model.IngredientCardDto> ingredientCardDtoListToIngredientCardDtoList(List<IngredientCardDto> list) {
        if ( list == null ) {
            return null;
        }

        List<moex.com.tp_ivt_team4_2026.model.IngredientCardDto> list1 = new ArrayList<moex.com.tp_ivt_team4_2026.model.IngredientCardDto>( list.size() );
        for ( IngredientCardDto ingredientCardDto : list ) {
            list1.add( ingredientCardDtoToIngredientCardDto( ingredientCardDto ) );
        }

        return list1;
    }
}
