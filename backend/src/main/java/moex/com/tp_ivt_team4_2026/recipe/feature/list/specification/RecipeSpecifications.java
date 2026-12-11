package moex.com.tp_ivt_team4_2026.recipe.feature.list.specification;

import jakarta.persistence.criteria.*;
import moex.com.tp_ivt_team4_2026.recipe.model.Recipe;
import org.springframework.data.jpa.domain.Specification;
import moex.com.tp_ivt_team4_2026.ingredient.model.Ingredient;
import moex.com.tp_ivt_team4_2026.product.model.Product;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

public final class RecipeSpecifications {
    private RecipeSpecifications() {}

    public static Specification<Recipe> byFilter(String title, UUID authorId, List<String> products) {
        return (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();

            if (title != null && !title.isBlank()) {
                predicates.add(cb.like(
                        cb.lower(root.get("title")),
                        "%" + title.toLowerCase() + "%"
                ));
            }

            if (authorId != null) {
                predicates.add(cb.equal(root.get("authorId"), authorId));
            }

            if (products != null && !products.isEmpty()) {
                List<String> normalized = products.stream()
                        .filter(p -> p != null && !p.isBlank())
                        .map(String::toLowerCase)
                        .toList();

                for (String productTitle : normalized) {
                    Subquery<Long> sub = query.subquery(Long.class);
                    Root<Recipe> subRoot = sub.from(Recipe.class);
                    Join<Recipe, Ingredient> ing = subRoot.join("ingredients");
                    Join<Ingredient, Product> prod = ing.join("product");

                    sub.select(cb.literal(1L))
                            .where(
                                    cb.equal(subRoot.get("id"), root.get("id")),
                                    cb.equal(cb.lower(prod.get("title")), productTitle)
                            );

                    predicates.add(cb.exists(sub));
                }
            }

            return cb.and(predicates.toArray(new Predicate[0]));
        };
    }
}
