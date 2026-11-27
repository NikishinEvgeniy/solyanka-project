package moex.com.tp_ivt_team4_2026.ingredient.feature.edit.mapper;

import moex.com.tp_ivt_team4_2026.ingredient.feature.edit.model.IngredientEditRequestDto;
import moex.com.tp_ivt_team4_2026.ingredient.feature.edit.model.IngredientEditResponseDto;
import moex.com.tp_ivt_team4_2026.ingredient.model.Ingredient;
import moex.com.tp_ivt_team4_2026.library.mapstruct.MapperConfiguration;
import moex.com.tp_ivt_team4_2026.model.EditIngredientRequestV1;
import moex.com.tp_ivt_team4_2026.model.EditIngredientResponseV1;
import moex.com.tp_ivt_team4_2026.product.model.Product;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.Named;

@Mapper(config = MapperConfiguration.class)
public interface IngredientEditMapper {

    IngredientEditRequestDto map(Long id, EditIngredientRequestV1 editIngredientRequestV1);

    @Mapping(target = "productId", source="product.id")
    IngredientEditResponseDto map(Ingredient ingredient);

    @Mapping(target = "recipe", ignore = true)
    @Mapping(target = "product.id", source = "productId")
    Ingredient map(IngredientEditRequestDto ingredientEditRequestDto);

    EditIngredientResponseV1 map(IngredientEditResponseDto ingredientEditResponseDto);

    @Mapping(target = "recipe", ignore = true)
    @Mapping(target = "product", source = "productId", qualifiedByName = "productFromId")
    void updateEntityFromDto(IngredientEditRequestDto dto, @MappingTarget Ingredient ingredient);

    @Named("productFromId")
    default Product productFromId(Long productId) {
        if (productId == null) return null;
        Product p = new Product();
        p.setId(productId);
        return p;
    }
}
