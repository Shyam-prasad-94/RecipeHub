package com.example.backend.service;

import com.example.backend.entity.Favourite;
import com.example.backend.entity.Recipe;
import com.example.backend.entity.User;
import com.example.backend.repository.FavouriteRepository;
import com.example.backend.repository.RecipeRepository;
import com.example.backend.repository.UserRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FavouriteService {

    private final FavouriteRepository favRepo;
    private final UserRepository userRepo;
    private final RecipeRepository recipeRepo;

    public FavouriteService(FavouriteRepository favRepo, UserRepository userRepo, RecipeRepository recipeRepo) {
        this.favRepo = favRepo;
        this.userRepo = userRepo;
        this.recipeRepo = recipeRepo;
    }

    // ADD TO FAVOURITE
    public String addToFavourite(String username, Long recipeId) {
        User user = userRepo.findByUsername(username);
        if (user == null) return "user_not_found";

        Recipe recipe = recipeRepo.findById(recipeId).orElse(null);
        if (recipe == null) return "recipe_not_found";

        Favourite exists = favRepo.findByUserAndRecipe(user, recipe);
        if (exists != null) return "already_exists";

        Favourite fav = new Favourite(user, recipe);
        favRepo.save(fav);

        return "added";
    }

    // REMOVE FAVOURITE (FIXED VERSION)
    public String removeFromFavourite(String username, Long recipeId) {
        User user = userRepo.findByUsername(username);
        if (user == null) return "user_not_found";

        Recipe recipe = recipeRepo.findById(recipeId).orElse(null);
        if (recipe == null) return "recipe_not_found";

        Favourite existing = favRepo.findByUserAndRecipe(user, recipe);
        if (existing == null) return "not_found";

        // SAFE delete — prevents 500 errors
        favRepo.delete(existing);

        return "removed";
    }

    // GET USER FAVORITES
    public List<Favourite> getUserFavourites(String username) {
        User user = userRepo.findByUsername(username);
        if (user == null) return List.of();

        return favRepo.findByUser(user);
    }
}
