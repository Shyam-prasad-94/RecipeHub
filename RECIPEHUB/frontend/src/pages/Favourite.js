import React, { useEffect, useState } from "react";
import api from "../api/api";
import RecipeCard from "../components/RecipeCard";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";

export default function Favourite() {

  const user = JSON.parse(localStorage.getItem("user"));
  const [favs, setFavs] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const loadFavs = async () => {
    let res = await api.get(`api/favourite/${user.username}`);
    setFavs(res.data);
  };

  useEffect(() => {
    loadFavs();
  }, []);

  return (
    <div className="container py-4">
      <h2 className="text-center fw-bold mb-4">❤️ Your Favourite Recipes</h2>

      <div className="row g-4">

        {favs.map(fav => (
          <div className="col-md-3" key={fav.id}>
            <RecipeCard
              recipe={fav.recipe}
              openModal={() => setSelectedRecipe(fav.recipe)}
              hideLike={true} showLikeButton={false}  // 👈 Hide Like button in favourites
            />
          </div>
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
