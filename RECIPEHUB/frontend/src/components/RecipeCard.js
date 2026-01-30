import React, { useState, useEffect } from "react";
import api from "../api/api";

export default function RecipeCard({ recipe, openModal, showLikeButton = true }) {
  const user = JSON.parse(localStorage.getItem("user"));

  const [liked, setLiked] = useState(false);

  useEffect(() => {
    setLiked(recipe.liked === true);
  }, [recipe]);

  const toggleFav = async () => {
    if (!user) return alert("Please login first!");

    if (!liked) {
      await api.post(`api/favourite/add?username=${user.username}&recipeId=${recipe.id}`);
      setLiked(true);
    } else {
      await api.delete(`api/favourite/remove`, {
        params: { username: user.username, recipeId: recipe.id },
      });
      setLiked(false);
    }
  };

  return (
    <div className="card shadow-sm rounded-4 h-100">
      
      <img
        src={recipe.imageUrl}
        className="card-img-top rounded-top"
        height="230"
        style={{ objectFit: "cover" }}
        alt="recipe"
      />

      <div className="card-body">
        <h5 className="fw-bold">{recipe.title}</h5>
        <p className="text-muted mb-2">
          <b>Category:</b> {recipe.category}
        </p>

        <div className="d-flex justify-content-between mt-3">

          {/* VIEW RECIPE BUTTON */}
          <button className="btn btn-warning" onClick={() => openModal(recipe)}>
            View Recipe →
          </button>

          {/* SHOW LIKE BUTTON ONLY IF showLikeButton = true */}
          {showLikeButton && (
            <button className="btn btn-outline-danger" onClick={toggleFav}>
              {liked ? "👎 Unlike" : "👍 Like"}
            </button>
          )}

        </div>
      </div>
    </div>
  );
}
