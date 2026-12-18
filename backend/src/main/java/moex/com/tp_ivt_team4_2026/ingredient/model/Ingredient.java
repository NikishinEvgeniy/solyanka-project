package moex.com.tp_ivt_team4_2026.ingredient.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import moex.com.tp_ivt_team4_2026.product.model.Product;
import moex.com.tp_ivt_team4_2026.recipe.model.Recipe;

import java.math.BigDecimal;

@Getter
@Setter
@Entity
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "ingredients", schema = "solyanka",
        uniqueConstraints = @UniqueConstraint(columnNames = {"recipe_id", "product_id"})
)
public class Ingredient {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "recipe_id", nullable = false)
    private Recipe recipe;

    @OneToOne
    @JoinColumn(name = "product_id", nullable = false)
    private Product product;

    @Column(nullable = false, precision = 10, scale = 5)
    private BigDecimal amount;

    @Pattern(regexp = "^[a-zA-Zа-яА-ЯёЁ\\s]+$")
    @Column(nullable = false, length = 50)
    private String unit;
}