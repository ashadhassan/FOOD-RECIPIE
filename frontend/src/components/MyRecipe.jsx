


import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const MyRecipe = () => {
  const [recipes, setRecipes] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMyRecipes = async () => {
      try {
        const token = sessionStorage.getItem("token");
        if (!token) return;

        const res = await axios.get("http://localhost:3000/recipe/my", {
          headers: { Authorization: "Bearer " + token },
        });
        setRecipes(res.data);
      } catch (err) {
        console.error("Error fetching my recipes:", err);
      }
    };
    fetchMyRecipes();
  }, []);

  const handleDelete = async (id) => {
    try {
      const token = sessionStorage.getItem("token");
      await axios.delete(`http://localhost:3000/recipe/${id}`, {
        headers: { Authorization: "Bearer " + token },
      });
      setRecipes(recipes.filter((r) => r._id !== id));
    } catch (err) {
      console.error("Error deleting recipe:", err);
    }
  };

  const handleEdit = (id) => {
    navigate(`/addrecipe?id=${id}`);
  };

  return (
    <div className="pt-28 min-h-screen bg-zinc-400 px-4">
      <h2 className="text-3xl font-extrabold mb-8 text-center text-zinc-800">
        My Recipes
      </h2>

      {recipes.length === 0 ? (
        <p className="text-center text-zinc-500 text-lg">
          You have not added any recipes yet.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {recipes.map((recipe) => (
            <div
              key={recipe._id}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-4 flex flex-col overflow-hidden"
            >
              {recipe.coverImage && (
                <img
                  src={`http://localhost:3000/images/${recipe.coverImage}`}
                  alt={recipe.title}
                  className="w-full h-44 object-cover rounded-xl mb-3 hover:scale-105 transition"
                />
              )}
              <h2 className="text-xl font-semibold text-zinc-800 mb-2 truncate">
                {recipe.title}
              </h2>
              <p className="text-sm text-zinc-600 mb-1">
                <strong>Time:</strong> {recipe.time}
              </p>
              <p className="text-sm text-zinc-600 mb-1 line-clamp-2">
                <strong>Ingredients:</strong> {recipe.ingredients}
              </p>
              <p className="text-sm text-zinc-600 line-clamp-3">
                <strong>Instructions:</strong> {recipe.instructions}
              </p>

              {/* Buttons */}
              <div className="flex gap-3 mt-4">
                <button
                  onClick={() => handleEdit(recipe._id)}
                  className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(recipe._id)}
                  className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyRecipe;
