package com.example.backend.repository;

import com.example.backend.entity.RecipeRequest;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RecipeRequestRepository extends JpaRepository<RecipeRequest, Long> {
}

