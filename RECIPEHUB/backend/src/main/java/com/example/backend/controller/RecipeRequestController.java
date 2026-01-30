package com.example.backend.controller;

import com.example.backend.entity.RecipeRequest;
import com.example.backend.service.RecipeRequestService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/request")
@CrossOrigin(origins = "http://localhost:3000")
public class RecipeRequestController {

    @Autowired
    private RecipeRequestService service;

    @PostMapping("/add")
    public String addRequest(@RequestBody RecipeRequest req) {
        service.save(req);
        return "success";
    }
    
}

