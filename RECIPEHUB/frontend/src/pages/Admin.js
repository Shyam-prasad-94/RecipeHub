import React, { useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";
import "./Admin.css";

export default function Admin() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });

const submitLogin = async () => {

  // 🛑 CHECK — Empty username
  if (!form.username.trim()) {
    return alert("Please enter username.");
  }

  // 🛑 CHECK — Empty password
  if (!form.password.trim()) {
    return alert("Please enter password.");
  }

  // 🛑 VALIDATION — username should not be numbers only
  if (/^\d+$/.test(form.username)) {
    return alert("Username should not contain only numbers.");
  }

  // 🛑 VALIDATION — password length 4–12
  if (form.password.length < 4 || form.password.length > 12) {
    return alert("Password length must be between 4 and 12 characters.");
  }

  try {
    const res = await api.post("/admin/login", form);

    if (res.data.success === true) {
      localStorage.setItem("admin", JSON.stringify(res.data.admin));
      navigate("/admin/panel");
    } else {
      alert("Invalid Admin Credentials");
    }
  } catch (err) {
    alert("Invalid Admin Credentials");
    console.error(err);
  }
};


  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Admin Login</h2>

      <div className="card p-4 col-md-4 mx-auto shadow">
        <input
          type="text"
          placeholder="Username"
          className="form-control mb-3"
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          className="form-control mb-3"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button className="btn btn-warning w-100" onClick={submitLogin}>
          Login
        </button>
      </div>
    </div>
  );
}
