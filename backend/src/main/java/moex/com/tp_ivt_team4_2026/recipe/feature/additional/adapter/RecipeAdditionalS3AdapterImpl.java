package moex.com.tp_ivt_team4_2026.recipe.feature.additional.adapter;

import io.awspring.cloud.s3.S3Resource;
import io.vavr.control.Try;
import lombok.RequiredArgsConstructor;
import moex.com.tp_ivt_team4_2026.library.s3.S3Gateway;
import moex.com.tp_ivt_team4_2026.recipe.feature.additional.exception.AdditionalFileReadException;
import moex.com.tp_ivt_team4_2026.recipe.feature.additional.exception.AdditionalFileUploadException;
import moex.com.tp_ivt_team4_2026.recipe.feature.additional.exception.InvalidAdditionalFileReferenceException;
import moex.com.tp_ivt_team4_2026.recipe.feature.additional.model.RecipeAdditionalRequestDto;
import org.springframework.stereotype.Component;

import java.io.InputStream;
import java.net.URI;
import java.util.UUID;

/**
 * <center><b>Класс адаптер</b></center>
 * <p>
 *  Данный класс позволяет адаптировать сервисный слой функционала к библиотеке S3.
 * </p>
 *
 * @author evgeniy
 * @since 12/1/26
 */
@Component
@RequiredArgsConstructor
public class RecipeAdditionalS3AdapterImpl implements RecipeAdditionalS3Adapter {

    private final S3Gateway s3RecipeGateway;

    @Override
    public String toStorageReference(RecipeAdditionalRequestDto recipeAdditionalRequestDto) {
        if (recipeAdditionalRequestDto.file() == null) {
            return null;
        }
        InputStream data = Try
                .of(() -> recipeAdditionalRequestDto.file().getInputStream())
                .getOrElseThrow(ex -> new AdditionalFileReadException(ex.getMessage()));
        S3Resource resource = Try
                .of(() -> s3RecipeGateway.send(UUID.randomUUID().toString(), data))
                .getOrElseThrow(ex -> new AdditionalFileUploadException(ex.getMessage()));
        URI uri = Try.of(resource::getURI).getOrElseThrow(ex -> new InvalidAdditionalFileReferenceException(ex.getMessage()));
        return uri.toString();
    }
}