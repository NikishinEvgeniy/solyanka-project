package moex.com.tp_ivt_team4_2026.library.paging.mapper;

import javax.annotation.processing.Generated;
import moex.com.tp_ivt_team4_2026.library.paging.model.PageDataDto;
import org.springframework.data.domain.Page;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-11-27T23:32:44+0300",
    comments = "version: 1.6.3, compiler: javac, environment: Java 22.0.2 (Eclipse Adoptium)"
)
@Component
public class PagingMapperImpl implements PagingMapper {

    @Override
    public PageDataDto map(Page<?> page) {
        if ( page == null ) {
            return null;
        }

        int page1 = 0;
        int size = 0;
        long totalElements = 0L;
        int totalPages = 0;
        boolean last = false;

        page1 = page.getNumber();
        size = page.getSize();
        totalElements = page.getTotalElements();
        totalPages = page.getTotalPages();
        last = page.isLast();

        PageDataDto pageDataDto = new PageDataDto( page1, size, totalElements, totalPages, last );

        return pageDataDto;
    }
}
