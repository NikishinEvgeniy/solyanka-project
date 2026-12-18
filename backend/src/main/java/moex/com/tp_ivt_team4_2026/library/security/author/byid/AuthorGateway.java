package moex.com.tp_ivt_team4_2026.library.security.author.byid;

import moex.com.tp_ivt_team4_2026.library.security.author.byid.model.AuthorProfile;

import java.util.UUID;

public interface AuthorGateway {
    AuthorProfile findByUUID(UUID id);
}