import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminPanel() {
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem("admin")) {
      navigate("/admin"); // safer than window.location.href
    }
  }, []);  // run only once on load

  return (
    <div className="container text-center mt-5">
      <h2 className="fw-bold mb-4">Admin Dashboard</h2>

      <button className="btn btn-primary m-2" onClick={() => navigate("/admin/panel/view")}>
        View Recipes
      </button>

      <button className="btn btn-success m-2" onClick={() => navigate("/admin/panel/add")}>
        Add Recipes
      </button>

      <button className="btn btn-danger m-2" onClick={() => navigate("/admin/panel/delete")}>
        Delete Recipes
      </button>
    </div>
  );
}
