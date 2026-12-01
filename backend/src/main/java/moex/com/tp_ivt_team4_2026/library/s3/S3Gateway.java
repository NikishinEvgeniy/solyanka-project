package moex.com.tp_ivt_team4_2026.library.s3;

import io.awspring.cloud.s3.S3Resource;

import java.io.InputStream;

/**
 * <center><b>Интерфейс шлюз</b></center>
 * <p>
 *  Данный интерфейс описывает контракт для отправки файлов в различные папки.
 * </p>
 *
 * @author evgeniy
 * @since 12/1/26
 */
public interface S3Gateway {
    S3Resource send(String key, InputStream data);
}