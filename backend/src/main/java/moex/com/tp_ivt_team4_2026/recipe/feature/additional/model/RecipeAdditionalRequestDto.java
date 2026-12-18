package moex.com.tp_ivt_team4_2026.recipe.feature.additional.model;

import org.springframework.web.multipart.MultipartFile;

public record RecipeAdditionalRequestDto(
        String title,
        String description,
        MultipartFile file
) {
}