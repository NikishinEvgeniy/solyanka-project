package moex.com.tp_ivt_team4_2026.recipe.feature.byid.service;

import lombok.RequiredArgsConstructor;
import moex.com.tp_ivt_team4_2026.recipe.feature.byid.exception.RecipeNotFoundException;
import moex.com.tp_ivt_team4_2026.recipe.feature.byid.model.RecipeDto;
import moex.com.tp_ivt_team4_2026.recipe.feature.byid.mapper.RecipeByIdMapper;
import moex.com.tp_ivt_team4_2026.recipe.feature.byid.repository.RecipeByIdRepository;
import moex.com.tp_ivt_team4_2026.recipe.model.Recipe;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.Date;

@Service
@RequiredArgsConstructor
public class RecipeByIdImpl implements RecipeByIdService {

    private final RecipeByIdRepository recipeByIdRepository;
    private final RecipeByIdMapper recipeByIdMapper;
    @Override
    public RecipeDto handle(Long id){
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        RecipeDto recipeDto = recipeByIdRepository.findById(id)
                .map(recipeByIdMapper::map)
                .orElseThrow(() -> new RecipeNotFoundException(id));
        String username = authentication.getName();
        return recipeByIdMapper.map(username, recipeDto);
    }
}
