package moex.com.tp_ivt_team4_2026.recipe.feature.list;

import lombok.SneakyThrows;
import moex.com.tp_ivt_team4_2026.library.AbstractIntegrationTest;
import moex.com.tp_ivt_team4_2026.library.FullSpringContextTest;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.test.context.jdbc.Sql;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.jwt;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;


@FullSpringContextTest
@Sql("/mock-recipes.sql")
@DisplayName("Проверка работоспособности домена [Recipes]")
class RecipeListControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    @SneakyThrows
    @DisplayName("Функционал GET [/api/v1/recipes] успешно возвращает список рецептов")
    void shouldReturnRecipeCardsWhenIncomingRequestIsApiRecipesGet() {
        // Arrange (migration)
        final int RECIPES_COUNT_IN_DATABASE = 15;
        final int PAGE = 0;
        final int LIMIT = 4;

        // Act && Assert
        mockMvc.perform(get("/api/v1/recipes?page={page}&limit={limit}", PAGE, LIMIT).with(jwt()))
                .andExpect(status().isOk())
                .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.recipes").isArray())
                .andExpect(jsonPath("$.recipes.length()").value(LIMIT))
                .andExpect(jsonPath("$.page").exists())
                .andExpect(jsonPath("$.size").exists())
                .andExpect(jsonPath("$.totalElements").value(RECIPES_COUNT_IN_DATABASE))
                .andExpect(jsonPath("$.totalPages").exists())
                .andExpect(jsonPath("$.last").exists());
    }

    @Test
    @SneakyThrows
    @DisplayName("Функционал GET [/api/v1/recipes] успешно возвращает список рецептов с фильтром по автору")
    void shouldReturnFilteredRecipeCardsWhenIncomingRequestIsApiRecipesGetWithUUID(){
        //Arrange
        final int PAGE = 0;
        final int LIMIT = 5;
        final String UUID = "11111111-1111-1111-1111-111111111111";

        //Act && Assert
        mockMvc.perform(get("/api/v1/recipes?page={page}&limit={limit}&author_id={uuid}", PAGE, LIMIT, UUID).with(jwt()))
                .andExpect(status().isOk())
                .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.recipes").isArray())
                .andExpect(jsonPath("$.recipes").isNotEmpty())
                .andExpect(jsonPath("$.recipes[0].id").value(19999));
    }

    @Test
    @SneakyThrows
    @DisplayName("Функционал GET [/api/v1/recipes] успешно возвращает список рецептов с фильтром по продуктам")
    void shouldReturnFilteredRecipeCardsWhenIncomingRequestIsApiRecipesGetWithIngredients(){
        //Arrange
        final int PAGE = 0;
        final int LIMIT = 5;
        final String PRODUCT = "P2";

        //Act && Assert
        mockMvc.perform(get("/api/v1/recipes?page={page}&limit={limit}&ingredients={product}", PAGE, LIMIT, PRODUCT).with(jwt()))
                .andExpect(status().isOk())
                .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.recipes").isArray())
                .andExpect(jsonPath("$.recipes").isNotEmpty())
                .andExpect(jsonPath("$.totalElements").value(3));
    }

    @Test
    @SneakyThrows
    @DisplayName("Функционал GET [/api/v1/recipes] успешно возвращает список рецептов с фильтром по названию")
    void shouldReturnFilteredRecipeCardsWhenIncomingRequestIsApiRecipesGetWithTitle(){
        //Arrange
        final int PAGE = 0;
        final int LIMIT = 5;
        final String TITLE = "Суп";

        //Act && Assert
        mockMvc.perform(get("/api/v1/recipes?page={page}&limit={limit}&title={title}", PAGE, LIMIT, TITLE).with(jwt()))
                .andExpect(status().isOk())
                .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.recipes").isArray())
                .andExpect(jsonPath("$.recipes").isNotEmpty())
                .andExpect(jsonPath("$.recipes[0].id").value(19992));
    }
}