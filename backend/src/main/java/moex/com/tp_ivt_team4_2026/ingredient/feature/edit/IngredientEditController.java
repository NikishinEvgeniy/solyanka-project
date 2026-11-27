package moex.com.tp_ivt_team4_2026.ingredient.feature.edit;

import lombok.RequiredArgsConstructor;
import moex.com.tp_ivt_team4_2026.api.EditIngredientApi;
import moex.com.tp_ivt_team4_2026.ingredient.feature.edit.mapper.IngredientEditMapper;
import moex.com.tp_ivt_team4_2026.ingredient.feature.edit.model.IngredientEditRequestDto;
import moex.com.tp_ivt_team4_2026.ingredient.feature.edit.model.IngredientEditResponseDto;
import moex.com.tp_ivt_team4_2026.ingredient.feature.edit.service.IngredientEditService;
import moex.com.tp_ivt_team4_2026.model.EditIngredientRequestV1;
import moex.com.tp_ivt_team4_2026.model.EditIngredientResponseV1;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
public class IngredientEditController implements EditIngredientApi {

    private final IngredientEditMapper ingredientEditMapper;
    private final IngredientEditService ingredientEditService;

    @Override
    public ResponseEntity<EditIngredientResponseV1> editIngredient (Long recipeId, Long ingredientId, EditIngredientRequestV1 editIngredientRequestV1){
        IngredientEditRequestDto ingredientEditRequestDto = ingredientEditMapper.map(editIngredientRequestV1);
        IngredientEditResponseDto ingredientEditResponseDto = ingredientEditService.handle(recipeId, ingredientId, ingredientEditRequestDto);
        return ResponseEntity
                .status(HttpStatus.OK)
                .body(ingredientEditMapper.map(ingredientEditResponseDto));
    }
}
