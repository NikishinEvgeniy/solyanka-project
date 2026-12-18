package moex.com.tp_ivt_team4_2026.recipe.feature.byid.service;

import lombok.RequiredArgsConstructor;
import moex.com.tp_ivt_team4_2026.library.security.author.byid.AuthorGateway;
import moex.com.tp_ivt_team4_2026.library.security.author.byid.model.AuthorProfile;
import moex.com.tp_ivt_team4_2026.recipe.feature.byid.exception.RecipeNotFoundException;
import moex.com.tp_ivt_team4_2026.recipe.feature.byid.model.RecipeDto;
import moex.com.tp_ivt_team4_2026.recipe.feature.byid.mapper.RecipeByIdMapper;
import moex.com.tp_ivt_team4_2026.recipe.feature.byid.repository.RecipeByIdRepository;
import moex.com.tp_ivt_team4_2026.recipe.model.Recipe;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class RecipeByIdImpl implements RecipeByIdService {

    private final AuthorGateway authorGateway;
    private final RecipeByIdMapper recipeByIdMapper;
    private final RecipeByIdRepository recipeByIdRepository;

    @Override
    public RecipeDto handle(Long id){
        Recipe recipe = recipeByIdRepository.findById(id).orElseThrow(() -> new RecipeNotFoundException(id));
        AuthorProfile profile = authorGateway.findByUUID(recipe.getAuthorId());
        return recipeByIdMapper.map(recipe, profile);
    }
}
