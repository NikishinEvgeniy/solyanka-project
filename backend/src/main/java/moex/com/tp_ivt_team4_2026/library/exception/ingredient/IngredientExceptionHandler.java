package moex.com.tp_ivt_team4_2026.library.exception.ingredient;

import moex.com.tp_ivt_team4_2026.model.ErrorResponseV1;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class IngredientExceptionHandler
{
    @ExceptionHandler(IngredientNotFoundException.class)
    public ResponseEntity<ErrorResponseV1> handleIngredientNotFound(IngredientNotFoundException e) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .contentType(MediaType.APPLICATION_JSON)
                .body(new ErrorResponseV1(e.getMessage()));
    }
}
