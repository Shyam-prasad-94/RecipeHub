import React, { useState } from "react";
import api from "../api/api";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const login = async (e) => {
    e.preventDefault();

    // ⛔ Validation
    if (/^\d+$/.test(username)) {
      alert("⚠ Username should not contain only numbers.");
      return;
    }
    if (password.length < 4 || password.length > 12) {
      alert("⚠ Password must be between 4 and 12 characters.");
      return;
    }

    const body = { username, password };
    const res = await api.post("api/user/login", body);

    if (res.data === "") {
      alert("User not found. Register first.");
      return;
    }

    localStorage.setItem("user", JSON.stringify(res.data));
    alert("Login Success");
    window.location.href = "/";
  };

  return (
    <div className="card p-4" style={{ maxWidth: 400, margin: "0 auto" }}>
      <h3>Login</h3>

      <form onSubmit={login}>
        <input
          className="form-control mt-2"
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          className="form-control mt-2"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="btn btn-warning mt-3 w-100">Login</button>

        <p className="mt-3">
          New User? <a href="/register">Create an Account</a>
        </p>
      </form>
    </div>
  );
}
