const express = require ("express")
const {getRecipe, addRecipe, editRecipe, deleteRecipe , getRecipes ,getMyRecipes, upload} = require ("../controllers/recipe.controller")
const verifyToken = require("../middleware/authMiddleware")
const router = new express.Router ()

router.get("/my", verifyToken,getMyRecipes);
router.get("/" , getRecipes)
router.put("/:id" , verifyToken, upload.single('coverImage'),editRecipe)
router.get("/:id" , getRecipe)
router.post("/" ,verifyToken,upload.single('coverImage'), addRecipe)
router.delete("/:id" , deleteRecipe)



module.exports = router



