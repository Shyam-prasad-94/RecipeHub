import React, { useState } from "react";
import api from "../api/api";

export default function Register() {
  const [form, setForm] = useState({
    username: "",
    password: "",
    fullName: "",
    role: "USER"
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const register = async (e) => {
    e.preventDefault();

    // 🔍 Validation
    if (!form.fullName.trim()) return alert("Enter Full Name");
    if (!/^[A-Za-z ]+$/.test(form.fullName)) return alert("Full Name should contain only alphabets");

    if (!form.username.trim()) return alert("Enter Username");
    if (/^\d+$/.test(form.username)) return alert("Username should not be only numbers");
    if (form.username.length < 3) return alert("Username must be at least 3 characters long");

    if (!form.password.trim()) return alert("Enter Password");
    if (form.password.length < 4 || form.password.length > 12)
      return alert("Password must be between 4 and 12 characters");

    try {
      let res = await api.post("/api/user/register", form);

      if (res.data === "username_exists") {
        alert("Username already exists. Try another.");
        return;
      }

      alert("Registration Successful! Please login.");
      window.location.href = "/login";
    } catch (err) {
      alert("Something went wrong. Try again later.");
      console.error(err);
    }
  };

  return (
    <div className="card p-4" style={{ maxWidth: 450, margin: "0 auto" }}>
      <h3>Create Account</h3>

      <form onSubmit={register}>
        <input
          className="form-control mt-2"
          name="fullName"
          placeholder="Full Name"
          value={form.fullName}
          onChange={handleChange}
        />

        <input
          className="form-control mt-2"
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
        />

        <input
          type="password"
          className="form-control mt-2"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
        />

        <button className="btn btn-warning w-100 mt-3">
          Register
        </button>
        <p className="mt-3">
          Already User <a href="/login">Login</a>
        </p>
      </form>
    </div>
  );
}
