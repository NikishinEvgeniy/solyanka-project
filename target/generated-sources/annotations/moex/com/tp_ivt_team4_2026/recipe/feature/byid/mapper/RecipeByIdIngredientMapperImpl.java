package moex.com.tp_ivt_team4_2026.recipe.feature.byid.mapper;

import java.math.BigDecimal;
import javax.annotation.processing.Generated;
import moex.com.tp_ivt_team4_2026.ingredient.model.Ingredient;
import moex.com.tp_ivt_team4_2026.product.model.Product;
import moex.com.tp_ivt_team4_2026.recipe.feature.byid.model.IngredientCardDto;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-11-27T23:32:44+0300",
    comments = "version: 1.6.3, compiler: javac, environment: Java 22.0.2 (Eclipse Adoptium)"
)
@Component
public class RecipeByIdIngredientMapperImpl implements RecipeByIdIngredientMapper {

    @Override
    public IngredientCardDto map(Ingredient ingredient) {
        if ( ingredient == null ) {
            return null;
        }

        String title = null;
        Long id = null;
        String unit = null;
        BigDecimal amount = null;

        title = ingredientProductTitle( ingredient );
        id = ingredient.getId();
        unit = ingredient.getUnit();
        amount = ingredient.getAmount();

        IngredientCardDto ingredientCardDto = new IngredientCardDto( id, unit, title, amount );

        return ingredientCardDto;
    }

    private String ingredientProductTitle(Ingredient ingredient) {
        Product product = ingredient.getProduct();
        if ( product == null ) {
            return null;
        }
        return product.getTitle();
    }
}
