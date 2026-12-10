package moex.com.tp_ivt_team4_2026.recipe.feature.list.repository;

import moex.com.tp_ivt_team4_2026.recipe.model.Recipe;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

/**
 * <center><b>Класс репозиторий</b></center>
 * <p>
 *  Данный класс является источником внешних данных.
 * </p>
 *
 * @author evgeniy
 * @since 11/11/26
 */
public interface RecipeListRepository extends JpaRepository<Recipe, Long>, JpaSpecificationExecutor<Recipe> {
}