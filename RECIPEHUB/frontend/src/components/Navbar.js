import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
  const admin = JSON.parse(localStorage.getItem("admin")); // 👈 added

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("admin");   // 👈 clear admin too
    navigate("/");
    window.location.reload();
  };

  return (
    <nav className="navbar">

      {/* LEFT — LOGO */}
      <div className="nav-left">
        <Link to="/" className="logo">🍽 Recipe Hub</Link>
      </div>

      {/* CENTER LINKS */}
      <div className="nav-links">
        {/* Show Home & Recipes only for normal users */}
        {!admin && (
          <>
            <Link to="/"><b>Home</b></Link>
            <Link to="/recipes"><b>Recipes</b></Link>
          </>
        )}

        {/* Favourite visible only for normal users */}
        {user && <Link to="/favourite"><b>Favourite</b></Link>}

        {/* Admin page link only when no user/admin is logged in */}
        {!user && !admin && <Link to="/admin"><b>Admin</b></Link>}
      </div>

      {/* RIGHT — LOGIN / LOGOUT BUTTON */}
      <div className="nav-right">
        {(user || admin) ? (
          <>
            <span className="username">
              👤 <b>{user?.username || admin?.username}</b>
            </span>

            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <button className="login-btn" onClick={() => navigate("/login")}>
            Login
          </button>
        )}
      </div>

    </nav>
  );
}
