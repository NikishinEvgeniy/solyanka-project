package moex.com.tp_ivt_team4_2026.ingredient.feature.edit;

import lombok.SneakyThrows;
import moex.com.tp_ivt_team4_2026.library.AbstractIntegrationTest;
import moex.com.tp_ivt_team4_2026.ingredient.feature.edit.repository.IngredientEditRepository;
import moex.com.tp_ivt_team4_2026.library.FullSpringContextTest;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors;
import org.springframework.test.context.jdbc.Sql;
import org.springframework.test.web.servlet.MockMvc;

import java.math.BigDecimal;
import java.util.UUID;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.jwt;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@FullSpringContextTest
@Sql("/mock-ingredients.sql")
@DisplayName("Проверка работоспособности домена [Ingredient] ")
public class IngredientEditControllerTest {
    @Autowired
    private MockMvc mockMvc;

    @Test
    @SneakyThrows
    void shouldReturnEditedIngredientWhenIncomingRequestIsIngredientEdit(){
        // Arrange
        UUID author_id = UUID.randomUUID();
        SecurityMockMvcRequestPostProcessors.JwtRequestPostProcessor jwtConfiguration = jwt()
                .jwt(builder -> builder.subject(author_id.toString()));

        Long productId = 10000L;
        Long ingredientId = 10000L;
        BigDecimal amount = BigDecimal.valueOf(4L);
        String unit = "Edited unit";
        String requestBody = String.format("""
            {
                "product_id": %d,
                "amount": %s,
                "unit": "%s"
            }
            """, productId, amount, unit);

        // Act & Assert
        mockMvc.perform(put("/api/v1/recipes/1/ingredients/%d".formatted(ingredientId))
                        .with(jwtConfiguration)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(requestBody))
                .andExpect(status().isOk())
                .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.product_id")
                        .value(productId))
                .andExpect(jsonPath("$.amount")
                        .value(4.0))
                .andExpect(jsonPath("$.unit")
                        .value(unit));
    }

}
