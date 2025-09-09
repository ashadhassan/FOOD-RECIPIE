
import React, { useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
// import RecipeItems from "./components/RecipeItems";
import AddFoodRecipe from "./pages/AddFoodRecipe";
import MyRecipe from "./components/MyRecipe";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    sessionStorage.getItem("isAuthenticated") === "true"
  );

  return (
    <div className="flex flex-col min-h-screen">
      <BrowserRouter>
        <Navbar
          isAuthenticated={isAuthenticated}
          setIsAuthenticated={setIsAuthenticated}
        />
        <main className="flex-grow">
          <Routes>
            <Route
              path="/"
              element={<Home isAuthenticated={isAuthenticated} setIsAuthenticated={setIsAuthenticated} />}
            />
            {/* <Route path="/recipe-items" element={<RecipeItems />} /> */}
            <Route path="/addrecipe" element={<AddFoodRecipe />} />
            <Route path="/my-recipe" element={<MyRecipe/>}></Route>
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
