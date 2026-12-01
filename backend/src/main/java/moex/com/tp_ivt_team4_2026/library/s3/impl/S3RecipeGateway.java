package moex.com.tp_ivt_team4_2026.library.s3.impl;

import io.awspring.cloud.s3.S3Resource;
import io.awspring.cloud.s3.S3Template;
import lombok.RequiredArgsConstructor;
import moex.com.tp_ivt_team4_2026.library.s3.S3Gateway;
import org.springframework.stereotype.Component;

import java.io.InputStream;

/**
 * <center><b>Класс шлюз</b></center>
 * <p>
 *  Данный класс предоставляет доступ к папке, в которой хранятся рецепты.
 * </p>
 *
 * @author evgeniy
 * @since 12/1/26
 */
@Component
@RequiredArgsConstructor
public class S3RecipeGateway implements S3Gateway {

    private final S3Template s3Template;
    private static final String RECIPE_BUCKET_NAME = "recipes";

    @Override
    public S3Resource send(String key, InputStream data) {
        return s3Template.upload(RECIPE_BUCKET_NAME, key, data);
    }
}