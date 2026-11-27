package moex.com.tp_ivt_team4_2026.ingredient.feature.delete.mapper;

import javax.annotation.processing.Generated;
import moex.com.tp_ivt_team4_2026.ingredient.feature.delete.model.IngredientDeleteResponseDtoV1;
import moex.com.tp_ivt_team4_2026.model.IngredientDeleteResponseV1;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-11-27T23:32:44+0300",
    comments = "version: 1.6.3, compiler: javac, environment: Java 22.0.2 (Eclipse Adoptium)"
)
@Component
public class IngredientDeleteMapperImpl implements IngredientDeleteMapper {

    @Override
    public IngredientDeleteResponseDtoV1 map(String message) {
        if ( message == null ) {
            return null;
        }

        String message1 = null;

        message1 = message;

        IngredientDeleteResponseDtoV1 ingredientDeleteResponseDtoV1 = new IngredientDeleteResponseDtoV1( message1 );

        return ingredientDeleteResponseDtoV1;
    }

    @Override
    public IngredientDeleteResponseV1 map(IngredientDeleteResponseDtoV1 dto) {
        if ( dto == null ) {
            return null;
        }

        IngredientDeleteResponseV1 ingredientDeleteResponseV1 = new IngredientDeleteResponseV1();

        ingredientDeleteResponseV1.setMessage( dto.message() );

        return ingredientDeleteResponseV1;
    }
}
