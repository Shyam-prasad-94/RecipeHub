import React, { useEffect, useState } from "react";
import api from "../api/api";
import RecipeCard from "../components/RecipeCard";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import "./Recipes.css";

export default function Recipes() {
  const [recipes, setRecipes] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(""); // 👈 category filter
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const loadRecipes = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      let res;
      if (category) {
        res = await api.get(`/api/recipes/filter?category=${category}`);
      } else {
        res = await api.get("/api/recipes/all");
      }

      let recipeList = res.data;

      if (user) {
        const favRes = await api.get(`/api/favourite/${user.username}`);
        const favIds = favRes.data.map(f => f.recipe.id);

        recipeList = recipeList.map(r => ({
          ...r,
          liked: favIds.includes(r.id)
        }));
      }

      setRecipes(recipeList);
    } catch (err) {
      console.log("Error loading recipes:", err);
    }
  };

  const searchRecipe = async () => {
    if (!search.trim()) return loadRecipes();

    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const res = await api.get(`/api/recipes/search?keyword=${search}`);

      let recipeList = res.data;

      if (user) {
        const favRes = await api.get(`/api/favourite/${user.username}`);
        const favIds = favRes.data.map(f => f.recipe.id);

        recipeList = recipeList.map(r => ({
          ...r,
          liked: favIds.includes(r.id)
        }));
      }

      setRecipes(recipeList);
    } catch (err) {
      console.log("Search error:", err);
    }
  };
  const filterCategory = async (category) => {
    if (!category) return loadRecipes(); // Reset if no category chosen
    try {
      const res = await api.get(`/api/recipes/filter?category=${category}`);
      setRecipes(res.data);
    } catch (err) {
      console.log("Filter error:", err);
    }
  };

  useEffect(() => {
    loadRecipes();
  }, [category]); // 👈 reload on category select

  return (
    <div className="recipes-page">
      <h2 className="recipes-title text-center fw-bold mb-4">🍲 Recipe Hub</h2>

      {/* Search + Filter Bar */}
      <div className="search-bar">
  <input
    type="text"
    placeholder="Search recipes (e.g., chicken, biryani)"
    className="search-input"
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />
  <button className="btn btn-warning search-btn" onClick={searchRecipe}>
    Search
  </button>

  {/* FILTER DROPDOWN */}
  <select
    className="filter-dropdown"
    onChange={(e) => filterCategory(e.target.value)}
  >
    <option value="">Filter by Category</option>
    <option value="Indian">Indian</option>
    <option value="Italian">Italian</option>
    <option value="Chinese">Chinese</option>
    <option value="Indo-Chinese">Indo-Chinese</option>
  </select>
</div>

      {/* RECIPES GRID */}
      <div className="recipes-grid">
        {recipes.length === 0 && (
          <h5 className="text-center text-muted">No recipes found.</h5>
        )}

        {recipes.map((r) => (
          <RecipeCard
            key={r.id}
            recipe={r}
            openModal={(recipe) => setSelectedRecipe(recipe)}
            showLikeButton={true}
          />
        ))}
      </div>

      {/* MODAL */}
      {selectedRecipe && (
        <Modal show={true} onHide={() => setSelectedRecipe(null)} size="lg">
          <Modal.Header closeButton>
            <Modal.Title>{selectedRecipe.title}</Modal.Title>
          </Modal.Header>

          <Modal.Body>
            <img
              src={selectedRecipe.imageUrl}
              alt=""
              className="img-fluid mb-3 rounded"
            />

            <h5><b>Category:</b> {selectedRecipe.category}</h5>

            <h5 className="mt-3 fw-bold">Ingredients:</h5>
            <p>{selectedRecipe.ingredients}</p>

            <h5 className="mt-3 fw-bold">Instructions:</h5>
            <p>{selectedRecipe.description}</p>

            {selectedRecipe.youtubeUrl && (
              <>
                <h5 className="fw-bold mt-3">📺 Watch Video:</h5>
                <div className="ratio ratio-16x9">
                  <iframe
                    src={
                      selectedRecipe.youtubeUrl.includes("watch?v=")
                        ? selectedRecipe.youtubeUrl.replace("watch?v=", "embed/")
                        : selectedRecipe.youtubeUrl.includes("youtu.be/")
                          ? selectedRecipe.youtubeUrl.replace("youtu.be/", "youtube.com/embed/")
                          : selectedRecipe.youtubeUrl
                    }
                    title="Recipe Video"
                    allowFullScreen
                  ></iframe>
                </div>
              </>
            )}
          </Modal.Body>

          <Modal.Footer>
            <Button variant="secondary" onClick={() => setSelectedRecipe(null)}>
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      )}
    </div>
  );
}
