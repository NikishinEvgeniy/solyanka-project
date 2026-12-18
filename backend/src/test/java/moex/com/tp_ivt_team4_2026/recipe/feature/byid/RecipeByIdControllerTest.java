package moex.com.tp_ivt_team4_2026.recipe.feature.byid;

import lombok.SneakyThrows;
import moex.com.tp_ivt_team4_2026.library.FullSpringContextTest;
import moex.com.tp_ivt_team4_2026.library.security.author.byid.AuthorGateway;
import moex.com.tp_ivt_team4_2026.library.security.author.byid.model.AuthorProfile;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.context.jdbc.Sql;
import org.springframework.test.web.servlet.MockMvc;

import static org.hamcrest.Matchers.containsString;
import static org.hamcrest.Matchers.hasSize;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.jwt;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@FullSpringContextTest
@DisplayName("Проверка работоспособности домена [Recipe]")
@Sql(value = "/mock-recipes.sql", executionPhase = Sql.ExecutionPhase.BEFORE_TEST_CLASS)
class RecipeByIdControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private AuthorGateway authorGateway;

    @Test
    @SneakyThrows
    @DisplayName("Функционал GET [/api/v1/recipes/{id}] успешно возвращает рецепт")
    void shouldReturnRecipeWhenIncomingRequestIsApiRecipesGetById() {
        // Arrange
        String username = "example";
        when(authorGateway.findByUUID(any())).thenReturn(new AuthorProfile(username));
        int expectedIngredientsSize = 3;
        final long RECIPE_ID_IN_DATABASE = 19999;

        // Act && Assert
        mockMvc.perform(get("/api/v1/recipes/{id}", RECIPE_ID_IN_DATABASE).with(jwt()))
                .andExpect(status().isOk())
                .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.id").value(RECIPE_ID_IN_DATABASE))
                .andExpect(jsonPath("$.title").isNotEmpty())
                .andExpect(jsonPath("$.description").isNotEmpty())
                .andExpect(jsonPath("$.image_url").hasJsonPath())
                .andExpect(jsonPath("$.author").value(username))
                .andExpect(jsonPath("$.created_at").exists())
                .andExpect(jsonPath("$.ingredients", hasSize(expectedIngredientsSize)));
    }

    @Test
    @SneakyThrows
    @DisplayName("Функционал GET [/api/v1/recipes/{id}] возвращает 404 для несуществующего рецепта")
    void shouldReturn404WhenRecipeNotFound() {
        // Arrange
        final long NON_EXISTENT_RECIPE_ID = Long.MAX_VALUE;

        // Act && Assert
        mockMvc.perform(get("/api/v1/recipes/{id}", NON_EXISTENT_RECIPE_ID).with(jwt()))
                .andExpect(status().isNotFound())
                .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.message")
                        .value(containsString(String.valueOf(NON_EXISTENT_RECIPE_ID))));
    }
}