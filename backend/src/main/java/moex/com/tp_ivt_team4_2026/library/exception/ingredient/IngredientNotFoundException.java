package moex.com.tp_ivt_team4_2026.library.exception.ingredient;

public class IngredientNotFoundException extends RuntimeException {
    private static final String INGREDIENT_NOT_FOUND_MESSAGE = "Ингредиент с id=%d не был найден";
    public IngredientNotFoundException(Long id) {
        super(INGREDIENT_NOT_FOUND_MESSAGE.formatted(id));
    }
}
