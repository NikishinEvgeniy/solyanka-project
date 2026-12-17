package moex.com.tp_ivt_team4_2026.recipe.feature.additional.adapter;

import moex.com.tp_ivt_team4_2026.recipe.feature.additional.model.RecipeAdditionalRequestDto;

/**
 * <center><b>Интерфейс адаптер</b></center>
 * <p>
 *  Данный интерфейс задает контракт для адаптирования функционала к библиотеке S3.
 * </p>
 *
 * @author evgeniy
 * @since 12/1/26
 */
public interface RecipeAdditionalS3Adapter {
    String toStorageReference(RecipeAdditionalRequestDto recipeAdditionalRequestDto);
}