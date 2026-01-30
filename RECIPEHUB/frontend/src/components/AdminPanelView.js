import React, { useEffect, useState } from "react";
import api from "../api/api";
import { useParams } from "react-router-dom";
import AddRecipeForm from "./AddRecipeForm";
import RecipeCard from "../components/RecipeCard";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";

export default function AdminPanelView() {
  const { type } = useParams();
  const [recipes, setRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);


  const loadRecipes = async () => {
    const res = await api.get("/admin/recipes");
    setRecipes(res.data);
  };

  useEffect(() => {
    if (type === "view" || type === "delete") loadRecipes();
  }, [type]);

  if (type === "add") return <AddRecipeForm />;

if (type === "view")
  return (
    <div className="container mt-4">

      <h2 className="text-center fw-bold mb-4">📘 All Recipes (Admin View)</h2>

      <div className="row">
        {recipes.length === 0 && (
          <h5 className="text-center text-muted">No recipes found.</h5>
        )}

        {recipes.map((r) => (
          <div className="col-md-3 mb-4" key={r.id}>
            <RecipeCard
              recipe={r}
              openModal={(recipe) => setSelectedRecipe(recipe)}
              showLikeButton={false}   // admin does NOT need like button
            />
          </div>
        ))}
      </div>

      {/* MODAL (same as Recipes page) */}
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


  if (type === "delete")
    return (
      <div className="row container mx-auto mt-4">
        {recipes.map((r) => (
          <div className="col-md-3 p-2" key={r.id}>
            <div className="card shadow p-2">
              <img src={r.imageUrl} height="200" className="card-img-top" />
              <h5>{r.title}</h5>

              <button
                className="btn btn-danger mt-2"
                onClick={async () => {
                  // 🔥 Added confirmation alert
                  const confirmDelete = window.confirm(
                    "Are you sure you want to delete this recipe?"
                  );

                  if (!confirmDelete) return;

                  await api.delete(`/admin/delete/${r.id}`);
                  loadRecipes();
                }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    );

  return null;
}
