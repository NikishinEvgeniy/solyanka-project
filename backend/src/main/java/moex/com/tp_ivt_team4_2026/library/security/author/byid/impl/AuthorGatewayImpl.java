package moex.com.tp_ivt_team4_2026.library.security.author.byid.impl;

import lombok.RequiredArgsConstructor;
import moex.com.tp_ivt_team4_2026.library.security.author.byid.AuthorGateway;
import moex.com.tp_ivt_team4_2026.library.security.author.byid.mapper.AuthorMapper;
import moex.com.tp_ivt_team4_2026.library.security.author.byid.model.AuthorProfile;
import moex.com.tp_ivt_team4_2026.library.security.configuration.KeycloakAdminProperties;
import org.keycloak.admin.client.Keycloak;
import org.keycloak.representations.idm.UserRepresentation;
import org.springframework.stereotype.Component;

import java.util.UUID;

@Component
@RequiredArgsConstructor
public class AuthorGatewayImpl implements AuthorGateway {

    private final Keycloak keycloak;
    private final AuthorMapper authorMapper;
    private final KeycloakAdminProperties properties;

    @Override
    public AuthorProfile findByUUID(UUID id) {
        UserRepresentation representation = keycloak
                .realm(properties.getRealm())
                .users()
                .get(id.toString())
                .toRepresentation();
        return authorMapper.map(representation);
    }
}