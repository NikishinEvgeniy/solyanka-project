package moex.com.tp_ivt_team4_2026.library.security.author.byid.mapper;

import moex.com.tp_ivt_team4_2026.library.mapstruct.MapperConfiguration;
import moex.com.tp_ivt_team4_2026.library.security.author.byid.model.AuthorProfile;
import org.keycloak.representations.idm.UserRepresentation;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(config = MapperConfiguration.class)
public interface AuthorMapper {
    @Mapping(target = "name", source = "username")
    AuthorProfile map(UserRepresentation representation);
}