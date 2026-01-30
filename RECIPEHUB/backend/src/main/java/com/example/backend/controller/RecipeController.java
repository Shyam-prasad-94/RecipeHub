package com.example.backend.controller;

import com.example.backend.entity.Recipe;
import com.example.backend.service.RecipeService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/recipes")
@CrossOrigin(origins = "http://localhost:3000")
public class RecipeController {

    @Autowired
    private RecipeService recipeService;

    @GetMapping("/all")
    public List<Recipe> getAllRecipes() {
        return recipeService.findAll();
    }

    @GetMapping("/search")
    public List<Recipe> searchRecipes(@RequestParam String keyword) {
        return recipeService.search(keyword);
    }

    @PostMapping("/add")
    public String addRecipe(@RequestBody Recipe recipe) {
        recipeService.save(recipe);
        return "Recipe added";
    }
    @GetMapping("/filter")
    public List<Recipe> filterByCategory(@RequestParam String category) {
        return recipeService.filterByCategory(category);
    }

}
