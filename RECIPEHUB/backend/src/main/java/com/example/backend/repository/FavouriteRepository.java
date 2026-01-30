package com.example.backend.repository;

import com.example.backend.entity.Favourite;
import com.example.backend.entity.User;

import com.example.backend.entity.Recipe;
import org.springframework.data.jpa.repository.JpaRepository;


import java.util.List;

public interface FavouriteRepository extends JpaRepository<Favourite, Long> {

    Favourite findByUserAndRecipe(User user, Recipe recipe);

    List<Favourite> findByUser(User user);

    void deleteById(Long recipeId);
}