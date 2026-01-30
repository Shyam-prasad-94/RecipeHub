import React, { useState } from "react";
import api from "../api/api";

export default function AddRecipeForm() {

  const [form, setForm] = useState({
    title: "",
    category: "",
    imageUrl: "",
    ingredients: "",
    description: "",
    youtubeUrl: "",
  });

  const update = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

const submit = async (e) => {
  if (/\d/.test(form.title)) {
  alert("Title should not contain numbers");
  return;
}
  e.preventDefault();

  // Validation check for every field
  for (let key in form) {
    if (!form[key].trim()) {
      const label =
        key === "imageUrl" ? "Image URL" :
        key === "youtubeUrl" ? "YouTube Link" :
        key.charAt(0).toUpperCase() + key.slice(1);

      alert(`Enter value of "${label}"`);
      return; // ⛔ stop submit
    }
  }

  let data = { ...form };

  // Convert YouTube to embed format
  if (data.youtubeUrl.includes("watch?v=")) {
    data.youtubeUrl = data.youtubeUrl.replace("watch?v=", "embed/");
  } else if (data.youtubeUrl.includes("youtu.be")) {
    data.youtubeUrl = data.youtubeUrl.replace("youtu.be/", "youtube.com/embed/");
  }

  await api.post("/admin/add", data);
  alert("Recipe Added!");

  // Reset form
  setForm({
    title: "",
    category: "",
    imageUrl: "",
    ingredients: "",
    description: "",
    youtubeUrl: "",
  });
};


  return (
    <div className="container col-md-6 mt-4">
      <div className="card shadow p-4">
        <h3>Add New Recipe</h3>

        <input className="form-control mb-2" name="title" placeholder="Title" value={form.title} required onChange={update} />
        <input className="form-control mb-2" name="category" placeholder="Category" value={form.category} required onChange={update} />
        <input className="form-control mb-2" name="imageUrl" placeholder="Image URL" type="url" required value={form.imageUrl} onChange={update} />

        <textarea className="form-control mb-2" rows="3" name="ingredients" placeholder="Ingredients" required value={form.ingredients} onChange={update}></textarea>
        <textarea className="form-control mb-2" rows="4" name="description" placeholder="Instructions" required value={form.description} onChange={update}></textarea>

        <input className="form-control mb-2" name="youtubeUrl" placeholder="YouTube Link" type="url" required value={form.youtubeUrl} onChange={update} />

        <button className="btn btn-success mt-2" onClick={submit}>Add Recipe</button>
      </div>
    </div>
  );
}
