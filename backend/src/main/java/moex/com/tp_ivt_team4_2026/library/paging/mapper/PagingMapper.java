package moex.com.tp_ivt_team4_2026.library.paging.mapper;

import moex.com.tp_ivt_team4_2026.library.mapstruct.MapperConfiguration;
import moex.com.tp_ivt_team4_2026.library.paging.model.PageDataDto;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.Named;
import org.springframework.data.domain.Page;

@Mapper(config = MapperConfiguration.class)
public interface PagingMapper {
    @Mapping(target = "page", source = "number")
    PageDataDto map(Page<?> page);
}