package moex.com.tp_ivt_team4_2026.ingredient.feature.additional.mapper;

import java.math.BigDecimal;
import javax.annotation.processing.Generated;
import moex.com.tp_ivt_team4_2026.ingredient.feature.additional.model.IngredientAdditionalRequestDto;
import moex.com.tp_ivt_team4_2026.ingredient.feature.additional.model.IngredientAdditionalResponseDto;
import moex.com.tp_ivt_team4_2026.ingredient.model.Ingredient;
import moex.com.tp_ivt_team4_2026.model.AddIngredientResponseV1;
import moex.com.tp_ivt_team4_2026.product.model.Product;
import moex.com.tp_ivt_team4_2026.recipe.model.Recipe;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-11-27T23:32:44+0300",
    comments = "version: 1.6.3, compiler: javac, environment: Java 22.0.2 (Eclipse Adoptium)"
)
@Component
public class IngredientAdditionalMapperImpl implements IngredientAdditionalMapper {

    @Override
    public IngredientAdditionalRequestDto map(Long recipeId, Long productId, BigDecimal amount, String unit) {
        if ( recipeId == null && productId == null && amount == null && unit == null ) {
            return null;
        }

        Long recipeId1 = null;
        recipeId1 = recipeId;
        Long productId1 = null;
        productId1 = productId;
        BigDecimal amount1 = null;
        amount1 = amount;
        String unit1 = null;
        unit1 = unit;

        IngredientAdditionalRequestDto ingredientAdditionalRequestDto = new IngredientAdditionalRequestDto( recipeId1, productId1, amount1, unit1 );

        return ingredientAdditionalRequestDto;
    }

    @Override
    public IngredientAdditionalResponseDto map(String message) {
        if ( message == null ) {
            return null;
        }

        String message1 = null;

        message1 = message;

        IngredientAdditionalResponseDto ingredientAdditionalResponseDto = new IngredientAdditionalResponseDto( message1 );

        return ingredientAdditionalResponseDto;
    }

    @Override
    public Ingredient map(IngredientAdditionalRequestDto dto) {
        if ( dto == null ) {
            return null;
        }

        Ingredient.IngredientBuilder ingredient = Ingredient.builder();

        ingredient.recipe( ingredientAdditionalRequestDtoToRecipe( dto ) );
        ingredient.product( ingredientAdditionalRequestDtoToProduct( dto ) );
        ingredient.amount( dto.amount() );
        ingredient.unit( dto.unit() );

        return ingredient.build();
    }

    @Override
    public AddIngredientResponseV1 map(IngredientAdditionalResponseDto dto) {
        if ( dto == null ) {
            return null;
        }

        AddIngredientResponseV1 addIngredientResponseV1 = new AddIngredientResponseV1();

        addIngredientResponseV1.setMessage( dto.message() );

        return addIngredientResponseV1;
    }

    protected Recipe ingredientAdditionalRequestDtoToRecipe(IngredientAdditionalRequestDto ingredientAdditionalRequestDto) {
        if ( ingredientAdditionalRequestDto == null ) {
            return null;
        }

        Recipe.RecipeBuilder recipe = Recipe.builder();

        recipe.id( ingredientAdditionalRequestDto.recipeId() );

        return recipe.build();
    }

    protected Product ingredientAdditionalRequestDtoToProduct(IngredientAdditionalRequestDto ingredientAdditionalRequestDto) {
        if ( ingredientAdditionalRequestDto == null ) {
            return null;
        }

        Product.ProductBuilder product = Product.builder();

        product.id( ingredientAdditionalRequestDto.productId() );

        return product.build();
    }
}
