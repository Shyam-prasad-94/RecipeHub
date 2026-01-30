package com.example.backend.controller;

import com.example.backend.entity.Favourite;
import com.example.backend.service.FavouriteService;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/favourite")
@CrossOrigin(origins = "http://localhost:3000")
public class FavouriteController {

    private final FavouriteService favouriteService;

    public FavouriteController(FavouriteService favouriteService) {
        this.favouriteService = favouriteService;
    }

    // ADD favourite
    @PostMapping("/add")
    public String addToFavourite(
            @RequestParam("username") String username,
            @RequestParam("recipeId") Long recipeId
    ) {
        return favouriteService.addToFavourite(username, recipeId);
    }

    // REMOVE favourite
    @DeleteMapping(value = "/remove")
    public String removeFavourite(
            @RequestParam("username") String username,
            @RequestParam("recipeId") Long recipeId
    ) {
        return favouriteService.removeFromFavourite(username, recipeId);
    }
    

    // GET all favourites of user
    @GetMapping("/{username}")
    public List<Favourite> getUserFavourites(@PathVariable("username") String username) {
        return favouriteService.getUserFavourites(username);
    }
}
