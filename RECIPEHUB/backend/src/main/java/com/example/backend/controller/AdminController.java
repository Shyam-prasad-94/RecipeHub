package com.example.backend.controller;

import com.example.backend.entity.Admin;
import com.example.backend.entity.Recipe;
import com.example.backend.repository.AdminRepository;
import com.example.backend.repository.RecipeRepository;
import com.example.backend.service.RecipeService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/admin")
@CrossOrigin
public class AdminController {

    @Autowired
    private AdminRepository adminRepo;

    @Autowired
    private RecipeRepository recipeRepo;

    // Admin login
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Admin loginData) {

        System.out.println("Received username = " + loginData.getUsername());
        System.out.println("Received password = " + loginData.getPassword());

        Admin admin = adminRepo.findByUsername(loginData.getUsername());

        if (admin == null) {
            System.out.println("Admin not found!");
            return ResponseEntity.status(401).body(Map.of("success", false));
        }

        if (!admin.getPassword().equals(loginData.getPassword())) {
            System.out.println("Password mismatch!");
            return ResponseEntity.status(401).body(Map.of("success", false));
        }

        return ResponseEntity.ok(Map.of("success", true, "admin", admin));
    }
    // Add Recipe
    @PostMapping("/add")
    public Recipe addRecipe(@RequestBody Recipe recipe) {
        return recipeRepo.save(recipe);
    }

    // Delete Recipe
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteRecipe(@PathVariable Long id) {

        // 1. Delete all favourites that reference this recipe
        recipeRepo.deleteById(id);

        // 2. Now safely delete the recipe
        recipeRepo.deleteById(id);

        return ResponseEntity.ok(Map.of("success", true, "message", "Recipe deleted"));
    }

    // Get all recipes
    @GetMapping("/recipes")
    public List<Recipe> getAll() {
        return recipeRepo.findAll();
    }
    
    
}

