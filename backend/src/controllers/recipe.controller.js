const recipeModel = require ("../models/recipe.model")
const multer = require ("multer")
const crypto = require ("crypto")
const path  = require ("path")

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname,"..","..", "public/images"))
  },
  filename: function (req, file, cb) {
    crypto.randomBytes(12 ,function(err,bytes){
        const fn = bytes.toString("hex") + path.extname(file.originalname)
        cb(null, fn)
    })
    
  }
})

const upload = multer({ storage: storage })

const getRecipes=async(req,res)=>{
    const recipes=await recipeModel.find()
    return res.json(recipes)
} 

const getRecipe=async(req,res)=>{
    const recipe=await recipeModel.findById(req.params.id)
    res.json(recipe)
}

const getMyRecipes = async (req, res) => {
  try {
    const recipes = await recipeModel.find({ createdBy: req.user.id }); // sirf ye user ke recipes
    res.json(recipes);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

const addRecipe=async(req,res)=>{
    // console.log(req.user)
    const {title,ingredients,instructions,time }=req.body 

    if(!title || !ingredients || !instructions)
    {
        res.json({message:"Required fields can't be empty"})
    }

    const newRecipe=await recipeModel.create({
        title,ingredients,instructions,time,
        coverImage:req.file? req.file.filename:null,
        createdBy:req.user.id
    })
   return res.json(newRecipe)
}

const editRecipe = async (req, res) => {
    try {
        let recipe = await recipeModel.findById(req.params.id);
        if (!recipe) return res.status(404).json({ message: "Recipe not found" });

        // Agar image upload hui hai
        const coverImage = req.file ? req.file.filename : recipe.coverImage;

        // FormData se fields aati hain as strings
        const { title, ingredients, instructions, time } = req.body;

        // Update recipe fields
        recipe.title = title || recipe.title;
        recipe.ingredients = ingredients || recipe.ingredients;
        recipe.instructions = instructions || recipe.instructions;
        recipe.time = time || recipe.time;
        recipe.coverImage = coverImage;

        const updatedRecipe = await recipe.save();

        res.status(200).json({ message: "Recipe updated successfully", recipe: updatedRecipe });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


const deleteRecipe = async (req, res) => {
    try {
        const recipe = await recipeModel.findByIdAndDelete(req.params.id);
        if(!recipe) return res.status(404).json({message:"Recipe not found"});
        res.status(200).json({message:"Recipe deleted successfully"});
    } catch (error) {
        res.status(500).json({message: error.message});
    }
}


module.exports = {getRecipes,getRecipe ,addRecipe,editRecipe,deleteRecipe ,getMyRecipes, upload}