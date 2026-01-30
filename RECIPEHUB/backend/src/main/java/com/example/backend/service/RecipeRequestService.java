package com.example.backend.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.backend.entity.RecipeRequest;
import com.example.backend.repository.RecipeRequestRepository;

@Service
public class RecipeRequestService {

    @Autowired
    private RecipeRequestRepository rrepo;

    public RecipeRequest save(RecipeRequest req) {
        return rrepo.save(req);
    }
}
