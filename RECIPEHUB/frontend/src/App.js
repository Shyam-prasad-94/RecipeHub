import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Favourite from "./pages/Favourite";
import Admin from "./pages/Admin";
import Recipes from "./pages/Recipes";
import Register from "./pages/Register";
import AdminPanel from "./components/AdminPanel";
import AdminPanelView from "./components/AdminPanelView";
import Footer from "./components/Footer";
function App() {

  const [user, setUser] = useState(null);
  const [adminLoggedIn, setAdminLoggedIn] = useState(
    localStorage.getItem("admin") === "true"
  );

  useEffect(() => {
    let data = localStorage.getItem("user");
    if (data) {
      setUser(JSON.parse(data));
    }
  }, []);

  return (
    <BrowserRouter>
      <Navbar adminLoggedIn={adminLoggedIn} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/recipes" element={<Recipes />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/favourite" element={<Favourite />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/admin/panel" element={<AdminPanel />} />
        <Route path="/admin/panel/:type" element={<AdminPanelView />} />

        <Route path="/admin" element={<Admin setAdminLoggedIn={setAdminLoggedIn} />} />
      </Routes>
      <Footer /> 
    </BrowserRouter>
    
  );
}

export default App;
