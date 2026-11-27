package moex.com.tp_ivt_team4_2026.recipe.feature.edit.mapper;

import java.time.OffsetDateTime;
import java.util.UUID;
import javax.annotation.processing.Generated;
import moex.com.tp_ivt_team4_2026.library.mapstruct.CurrentUserIdMapper;
import moex.com.tp_ivt_team4_2026.model.EditRecipeResponseV1;
import moex.com.tp_ivt_team4_2026.recipe.feature.edit.model.RecipeEditRequestDto;
import moex.com.tp_ivt_team4_2026.recipe.feature.edit.model.RecipeEditResponseDto;
import moex.com.tp_ivt_team4_2026.recipe.model.Recipe;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-11-27T23:49:00+0300",
    comments = "version: 1.6.3, compiler: javac, environment: Java 22.0.2 (Eclipse Adoptium)"
)
@Component
public class RecipeEditMapperImpl implements RecipeEditMapper {

    @Autowired
    private CurrentUserIdMapper currentUserIdMapper;

    @Override
    public RecipeEditRequestDto map(Long id, String title, String description) {
        if ( id == null && title == null && description == null ) {
            return null;
        }

        Long id1 = null;
        id1 = id;
        String title1 = null;
        title1 = title;
        String description1 = null;
        description1 = description;

        RecipeEditRequestDto recipeEditRequestDto = new RecipeEditRequestDto( id1, title1, description1 );

        return recipeEditRequestDto;
    }

    @Override
    public RecipeEditResponseDto map(Recipe recipe) {
        if ( recipe == null ) {
            return null;
        }

        Long id = null;
        String title = null;
        String description = null;
        String imageUrl = null;
        UUID authorId = null;
        OffsetDateTime createdAt = null;
        OffsetDateTime updatedAt = null;

        id = recipe.getId();
        title = recipe.getTitle();
        description = recipe.getDescription();
        imageUrl = recipe.getImageUrl();
        authorId = recipe.getAuthorId();
        createdAt = recipe.getCreatedAt();
        updatedAt = recipe.getUpdatedAt();

        RecipeEditResponseDto recipeEditResponseDto = new RecipeEditResponseDto( id, title, description, imageUrl, authorId, createdAt, updatedAt );

        return recipeEditResponseDto;
    }

    @Override
    public Recipe map(RecipeEditRequestDto dto) {
        if ( dto == null ) {
            return null;
        }

        Recipe.RecipeBuilder recipe = Recipe.builder();

        recipe.authorId( currentUserIdMapper.getCurrentUserId( dto ) );
        recipe.id( dto.id() );
        recipe.title( dto.title() );
        recipe.description( dto.description() );

        return recipe.build();
    }

    @Override
    public void updateEntityFromDto(Recipe recipe, RecipeEditRequestDto dto) {
        if ( dto == null ) {
            return;
        }

        recipe.setTitle( dto.title() );
        recipe.setDescription( dto.description() );
    }

    @Override
    public EditRecipeResponseV1 map(RecipeEditResponseDto EditResponseDto) {
        if ( EditResponseDto == null ) {
            return null;
        }

        EditRecipeResponseV1 editRecipeResponseV1 = new EditRecipeResponseV1();

        editRecipeResponseV1.setId( EditResponseDto.id() );
        editRecipeResponseV1.setTitle( EditResponseDto.title() );
        editRecipeResponseV1.setDescription( EditResponseDto.description() );
        editRecipeResponseV1.setImageUrl( EditResponseDto.imageUrl() );
        editRecipeResponseV1.setAuthorId( EditResponseDto.authorId() );
        editRecipeResponseV1.setCreatedAt( EditResponseDto.createdAt() );
        editRecipeResponseV1.setUpdatedAt( EditResponseDto.updatedAt() );

        return editRecipeResponseV1;
    }
}
