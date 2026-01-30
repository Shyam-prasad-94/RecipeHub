package com.example.backend.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "recipes")
public class Recipe {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private String category;

    @Column(length = 2000)
    private String description;

    @Column(length = 2000)
    private String ingredients;

    @Column(length = 1000)
    private String imageUrl;

    @Column(name = "youtube_url", length = 1000)
    private String youtubeUrl;

    public Recipe() {
    }

    // Remove ID from constructor — ID must auto-generate
    public Recipe(String title, String category, String description,
                  String ingredients, String imageUrl, String youtubeUrl) {
        this.title = title;
        this.category = category;
        this.description = description;
        this.ingredients = ingredients;
        this.imageUrl = imageUrl;
        this.youtubeUrl = youtubeUrl;
    }

    // Getters / Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getIngredients() { return ingredients; }
    public void setIngredients(String ingredients) { this.ingredients = ingredients; }

    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }

    public String getYoutubeUrl() { return youtubeUrl; }
    public void setYoutubeUrl(String youtubeUrl) { this.youtubeUrl = youtubeUrl; }

    @Override
    public String toString() {
        return "Recipe{" +
                "id=" + id +
                ", title='" + title + '\'' +
                ", category='" + category + '\'' +
                ", description='" + description + '\'' +
                ", ingredients='" + ingredients + '\'' +
                ", imageUrl='" + imageUrl + '\'' +
                ", youtubeUrl='" + youtubeUrl + '\'' +
                '}';
    }
}
