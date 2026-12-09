package moex.com.tp_ivt_team4_2026.library;

import org.springframework.boot.test.context.TestConfiguration;
import org.springframework.boot.testcontainers.service.connection.ServiceConnection;
import org.springframework.context.annotation.Bean;
import org.testcontainers.postgresql.PostgreSQLContainer;

@TestConfiguration
public class AbstractIntegrationTest {
    @Bean
    @ServiceConnection
    PostgreSQLContainer postgres(){
        return new PostgreSQLContainer("postgres:18");
    }
}