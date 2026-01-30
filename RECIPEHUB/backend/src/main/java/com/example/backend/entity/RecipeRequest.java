package com.example.backend.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "recipe_requests")
public class RecipeRequest {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	private String username; // who requested
	private String recipeName; // requested recipe
	@Column(length = 2000)
	private String description; // details

	private LocalDateTime createdAt;

	public RecipeRequest() {
	}

	public RecipeRequest(String username, String recipeName, String description) {
		this.username = username;
		this.recipeName = recipeName;
		this.description = description;
		this.createdAt = LocalDateTime.now();
	}

	@PrePersist
	public void onCreate() {
		if (createdAt == null) {
			createdAt = LocalDateTime.now();
		}
	}

	// getters & setters
	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public String getUsername() {
		return username;
	}

	public void setUsername(String username) {
		this.username = username;
	}

	public String getRecipeName() {
		return recipeName;
	}

	public void setRecipeName(String recipeName) {
		this.recipeName = recipeName;
	}

	public String getDescription() {
		return description;
	}

	public void setDescription(String description) {
		this.description = description;
	}

	public LocalDateTime getCreatedAt() {
		return createdAt;
	}

	public void setCreatedAt(LocalDateTime createdAt) {
		this.createdAt = createdAt;
	}

	@Override
	public String toString() {
		return "RecipeRequest [id=" + id + ", username=" + username + ", recipeName=" + recipeName + ", description="
				+ description + ", createdAt=" + createdAt + "]";
	}

}
