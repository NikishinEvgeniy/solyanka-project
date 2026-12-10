package moex.com.tp_ivt_team4_2026.recipe.feature.list.model;

import org.springframework.data.domain.Pageable;

import java.util.List;
import java.util.UUID;

public record RecipeFilterContextDto(
        Pageable pageable,
        String title,
        UUID authorId,
        List<String> products) {
}
