import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";
import api from "../api/api";

export default function Home() {
    const user = JSON.parse(localStorage.getItem("user"));
    const [req, setReq] = useState({ recipeName: "", description: "" });

    const submitRequest = async () => {

        // 🚨 check login
        if (!user) {
            alert("Please login first to submit a recipe request");
            window.location.href = "/login";
            return;
        }
        if (!req.recipeName.trim()) return alert("Enter Recipe Name");
        if (!req.description.trim()) return alert("Enter Description");

        await api.post("/api/request/add", {
            username: user.username,
            recipeName: req.recipeName,
            description: req.description,
        });

        alert("Request Submitted 😊");
        setReq({ recipeName: "", description: "" });
    };


    return (
        <div className="home-full">

            {/* HERO FULL WIDTH */}
            <section className="hero-section">
                <div className="hero-content">
                    <h1 className="hero-title">
                        Welcome to <span className="highlight">RecipeHub</span> 🍳
                    </h1>
                    <p className="hero-subtitle">
                        Discover, cook, and enjoy delicious meals from around the world.
                        Save favourites, filter by category, and explore the magic of food!
                    </p>
                    <Link to="/recipes" className="explore-btn"><b>Explore Recipes →</b></Link>
                </div>
            </section>

            {/* FULL WIDTH IMAGE STRIP */}
            <section className="image-strip">
                <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836" alt="Dish 1" />
                <img src="https://images.unsplash.com/photo-1661685452870-e89b6e8c14fa?q=80&w=1170&auto=format" alt="Dish 2" />
                <img src="https://images.unsplash.com/photo-1525755662778-989d0524087e" alt="Dish 3" />
            </section>

            {/* ALL-TIME FAVORITES SECTION */}
            <section className="favourites-showcase">
                <h2 className="section-title">🔥 All-Time Favourite Recipes</h2>
                <div className="favourites-row">
                    <div className="fav-card">
                        <img src="https://images.unsplash.com/photo-1708782344490-9026aaa5eec7?w=600" alt="Chicken Curry" />
                        <div className="fav-info">
                            <h3>Chicken Curry</h3>
                            <p>Spicy, rich, and full of flavours loved by everyone.</p>
                        </div>
                    </div>

                    <div className="fav-card">
                        <img src="https://images.unsplash.com/photo-1701579231378-3726490a407b?w=600" alt="Paneer" />
                        <div className="fav-info">
                            <h3>Paneer Butter Masala</h3>
                            <p>Silky smooth Paneer tossed in creamy cheese sauce.</p>
                        </div>
                    </div>

                    <div className="fav-card">
                        <img src="https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600" alt="Biryani" />
                        <div className="fav-info">
                            <h3>Traditional Biryani</h3>
                            <p>Aromatic rice blended with rich spices and tender meat.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ABOUT PLATFORM SECTION */}
            <section className="about-platform">
                <h2 className="section-title">🌟 What Makes RecipeHub Special?</h2>
                <div className="about-grid">
                    <div className="about-card"><div className="icon-circle">📘</div><h3>Easy To Follow</h3><p>Simple recipes even beginners can follow.</p></div>
                    <div className="about-card"><div className="icon-circle">🌍</div><h3>Global Recipes</h3><p>Indian, Chinese, Italian and more.</p></div>
                    <div className="about-card"><div className="icon-circle">🥗</div><h3>Healthy Choices</h3><p>Low-calorie & high-protein meals.</p></div>
                    <div className="about-card"><div className="icon-circle">⚡</div><h3>Fast Search</h3><p>Find recipes instantly.</p></div>
                </div>
            </section>

            {/* FEATURES SECTION */}
            <section className="features-section">
                <h2 className="features-title">Why Choose RecipeHub?</h2>
                <div className="features-grid">
                    <div className="feature-box">🔍 Search Recipes<br /><span>Find recipes instantly.</span></div>
                    <div className="feature-box">⏳ Filter by Category<br /><span>Filters recipes as needed.</span></div>
                    <div className="feature-box">🍽 Explore Recipes<br /><span>Browse hundreds of delicious recipes.</span></div>
                    <div className="feature-box">❤️ Save Favourites<br /><span>Keep the meals you love.</span></div>                   
                    <div className="feature-box">🛠 Admin Panel<br /><span>Admins manage recipes here.</span></div>
                </div>
            </section>

            {/* ⭐ REQUEST RECIPE SECTION (only if user logged in) */}
            {(
                <section className="request-section">
                    <div className="request-grid">

                        {/* Left Image / Quote */}
                        <div className="request-left">
                            <img
                                src="https://images.unsplash.com/photo-1576867757603-05b134ebc379?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                                alt="Request Recipe"
                                className="request-img"
                            />
                            <h3 className="quote">“Missing your favourite dish? Request it and we’ll add it soon!”</h3>
                        </div>

                        {/* Right Form */}
                        <div className="request-right">
                            <h2>📌 Request a New Recipe</h2>

                            <input
                                type="text"
                                className="form-control mt-2"
                                placeholder="Enter Recipe Name"
                                value={req.recipeName}
                                onChange={(e) => setReq({ ...req, recipeName: e.target.value })}
                            />

                            <textarea
                                className="form-control mt-2"
                                placeholder="Describe the recipe you want..."
                                rows="4"
                                value={req.description}
                                onChange={(e) => setReq({ ...req, description: e.target.value })}
                            ></textarea>
                            {!user && <p className="text-danger mt-2">Login required to submit request.</p>}

                            <button className="btn btn-warning mt-3 w-100" onClick={submitRequest}>
                                Submit Request
                            </button>
                        </div>

                    </div>
                </section>
            )}

        </div>
    );
}
