


import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Modal from "../components/Modal";
import InputForm from "../components/InputForm";

const Home = ({ isAuthenticated, setIsAuthenticated }) => {
  const [recipes, setRecipes] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  // Navigate to protected route or show login
  const handleProtectedClick = (path) => {
    if (isAuthenticated) {
      navigate(path);
    } else {
      setIsOpen(true);
    }
  };

  // Fetch recipes
  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const res = await axios.get("http://localhost:3000/recipe");
        const data = Array.isArray(res.data) ? res.data : [];
        const updatedData = data.map((r) => ({ ...r, isFavourite: false }));
        setRecipes(updatedData);
      } catch (error) {
        console.error("Error fetching recipes:", error);
      }
    };
    fetchRecipes();
  }, []);

  return (
    <div className="pt-28 p-4 min-h-screen bg-gradient-to-br from-blue-50 via-blue-300 to-blue-200">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4 md:gap-0">
        <h1 className="text-3xl font-extrabold text-blue-800 drop-shadow-sm focus:outline-none focus:ring-0">
          All Recipes
        </h1>
        <button
          onClick={() => handleProtectedClick("/addrecipe")}
          className="px-5 py-2 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 hover:shadow-lg transition transform hover:scale-105 focus:outline-none focus:ring-0"
        >
          Share Your Recipe
        </button>
      </div>

      {/* Modal */}
      {isOpen && (
        <Modal onClose={() => setIsOpen(false)}>
          <InputForm
            onLoginSuccess={() => {
              localStorage.setItem("isAuthenticated", "true");
              setIsAuthenticated(true);
              setIsOpen(false);
              navigate("/addrecipe");
            }}
          />
        </Modal>
      )}

      {/* Recipes Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {recipes.length > 0 ? (
          recipes.map((recipe) => (
            <div
              key={recipe._id}
              className="border rounded-xl shadow-md p-4 relative bg-white/90 backdrop-blur hover:shadow-xl transition transform hover:scale-105 overflow-hidden"
            >
              {recipe.coverImage && (
                <img
                  src={`http://localhost:3000/images/${recipe.coverImage}`}
                  alt={recipe.title}
                  className="w-full h-40 object-cover rounded-md"
                />
              )}

              <h2 className="text-xl font-bold mb-2 text-gray-800">
                {recipe.title}
              </h2>
              <p className="text-gray-700 mb-2">
                <strong className="text-blue-700">Time:</strong> {recipe.time}
              </p>
              <p className="text-gray-700 mb-2">
                <strong className="text-blue-700">Ingredients:</strong>{" "}
                {recipe.ingredients}
              </p>
              <p className="text-gray-700">
                <strong className="text-blue-700">Instructions:</strong>{" "}
                {recipe.instructions}
              </p>
            </div>
          ))
        ) : (
          <p className="text-gray-600 col-span-full text-center">
            No recipes found
          </p>
        )}
      </div>
    </div>
  );
};

export default Home;
