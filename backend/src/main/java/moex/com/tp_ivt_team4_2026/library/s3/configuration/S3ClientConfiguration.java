package moex.com.tp_ivt_team4_2026.library.s3.configuration;

import io.awspring.cloud.autoconfigure.s3.properties.S3Properties;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import software.amazon.awssdk.auth.credentials.AwsCredentialsProvider;
import software.amazon.awssdk.core.checksums.RequestChecksumCalculation;
import software.amazon.awssdk.core.checksums.ResponseChecksumValidation;
import software.amazon.awssdk.regions.providers.AwsRegionProvider;
import software.amazon.awssdk.services.s3.S3Client;

/**
 * <center><b>Класс конфигурации</b></center>
 * <p>
 *  Данный класс конфигурирует S3Client для подключения к файловому хранилищу.
 * </p>
 *
 * @author evgeniy
 * @since 12/1/26
 */
@Configuration
@RequiredArgsConstructor
public class S3ClientConfiguration {

    private final S3Properties settings;
    private final AwsRegionProvider regionProvider;
    private final AwsCredentialsProvider credentialsProvider;

    @Bean
    public S3Client s3Client() {
        return S3Client.builder()
                .endpointOverride(settings.getEndpoint())
                .region(regionProvider.getRegion())
                .credentialsProvider(credentialsProvider)
                .forcePathStyle(true)
                .requestChecksumCalculation(RequestChecksumCalculation.WHEN_REQUIRED)
                .responseChecksumValidation(ResponseChecksumValidation.WHEN_REQUIRED)
                .build();
    }
}