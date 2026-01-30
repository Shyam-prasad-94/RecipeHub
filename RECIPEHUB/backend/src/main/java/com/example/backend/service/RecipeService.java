package com.example.backend.service;

import com.example.backend.entity.Recipe;
import com.example.backend.repository.RecipeRepository;

import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class RecipeService {

    private final RecipeRepository recipeRepo;

    public RecipeService(RecipeRepository recipeRepo) {
        this.recipeRepo = recipeRepo;
    }

    // Save or update recipe
    public void save(Recipe recipe) {
        recipeRepo.save(recipe);
    }

    // Get all recipes
    public List<Recipe> findAll() {
        return recipeRepo.findAll();
    }

    // Search recipes by title
    public List<Recipe> search(String title) {
        return recipeRepo.findByTitleContainingIgnoreCase(title);
    }

    // Filter recipes by category
    public List<Recipe> filterByCategory(String category) {
        return recipeRepo.findByCategoryIgnoreCase(category);
    }

    // Get recipe by ID
    public Recipe getRecipeById(Long id) {
        return recipeRepo.findById(id).orElse(null);
    }

    // Delete recipe
    public void deleteRecipe(Long id) {
        recipeRepo.deleteById(id);
    }
}
