


import axios from "axios";
import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../index.css";

export default function AddFoodRecipe() {
  const [recipeData, setRecipeData] = useState({
    title: "",
    time: "",
    ingredients: "",
    instructions: "",
    coverImage: null,
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const recipeId = searchParams.get("id"); // ✅ If id exists → edit mode

  // Prefill form in edit mode
  useEffect(() => {
    if (!recipeId) return;
    const fetchRecipe = async () => {
      try {
        const token = sessionStorage.getItem("token");
        const res = await axios.get(`http://localhost:3000/recipe/${recipeId}`, {
          headers: { Authorization: "Bearer " + token },
        });
        setRecipeData({
          title: res.data.title,
          time: res.data.time,
          ingredients: res.data.ingredients,
          instructions: res.data.instructions,
          coverImage: null,
        });
      } catch (err) {
        console.error("Error fetching recipe for edit:", err);
      }
    };
    fetchRecipe();
  }, [recipeId]);

  const onHandleChange = (e) => {
    const { name, value } = e.target;
    setRecipeData({ ...recipeData, [name]: value });
  };

  const onHandleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const { title, ingredients, instructions, time, coverImage } = recipeData;
    if (!title || !ingredients || !instructions) {
      setError("Title, Ingredients, and Instructions are required");
      return;
    }

    const token = sessionStorage.getItem("token");
    if (!token) {
      alert("Please login first!");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("ingredients", ingredients);
      formData.append("instructions", instructions);
      formData.append("time", time);
      if (coverImage) formData.append("coverImage", coverImage);

      if (recipeId) {
        // Edit mode
        await axios.put(`http://localhost:3000/recipe/${recipeId}`, formData, {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: "Bearer " + token,
          },
        });
      } else {
        // Add mode
        await axios.post("http://localhost:3000/recipe", formData, {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: "Bearer " + token,
          },
        });
      }

      navigate("/my-recipe"); // Redirect after add/edit
    } catch (err) {
      console.error(err);
      setError("Failed to save recipe. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-24 p-4 min-h-screen bg-gradient-to-br from-gray-400 to-gray-400 flex justify-center items-center">
      <form
        className="w-full max-w-2xl bg-zinc-300 p-6 md:p-8 rounded-2xl shadow-xl"
        onSubmit={onHandleSubmit}
      >
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center text-gray-800">
          {recipeId ? "Edit Recipe" : "Add New Recipe"}
        </h2>

        {error && (
          <p className="text-red-500 mb-4 text-center font-medium">{error}</p>
        )}

        {/* Title */}
        <div className="mb-4">
          <label className="block font-semibold mb-1 text-gray-700">Title</label>
          <input
            type="text"
            name="title"
            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none"
            onChange={onHandleChange}
            value={recipeData.title}
          />
        </div>

        {/* Time */}
        <div className="mb-4">
          <label className="block font-semibold mb-1 text-gray-700">Time</label>
          <input
            type="text"
            name="time"
            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none"
            onChange={onHandleChange}
            value={recipeData.time}
          />
        </div>

        {/* Ingredients */}
        <div className="mb-4">
          <label className="block font-semibold mb-1 text-gray-700">
            Ingredients
          </label>
          <textarea
            name="ingredients"
            rows="4"
            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none resize-none"
            onChange={onHandleChange}
            value={recipeData.ingredients}
          ></textarea>
        </div>

        {/* Instructions */}
        <div className="mb-4">
          <label className="block font-semibold mb-1 text-gray-700">
            Instructions
          </label>
          <textarea
            name="instructions"
            rows="4"
            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none resize-none"
            onChange={onHandleChange}
            value={recipeData.instructions}
          ></textarea>
        </div>

        {/* Image */}
        <div className="mb-6">
          <label className="block font-semibold mb-1 text-gray-700">
            Image File (Optional)
          </label>
          <input
            type="file"
            name="coverImage"
            accept="image/*"
            className="w-full border rounded-lg p-2 cursor-pointer"
            onChange={(e) =>
              setRecipeData({ ...recipeData, coverImage: e.target.files[0] })
            }
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-blue-600 transition disabled:opacity-50"
          disabled={loading}
        >
          {loading ? "Saving..." : recipeId ? "Update Recipe" : "Add Recipe"}
        </button>
      </form>
    </div>
  );
}
