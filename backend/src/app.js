const express = require ('express')
const app = express()
const cookieParser  = require ('cookie-parser')
const dotenv = require ("dotenv")
dotenv.config()
const cors = require("cors")
const authRoute = require ("./routes/user.routes")
const recipeRoute = require ("./routes/recipe.routes")
const path = require ("path")
app.use(express.json())
app.use(cookieParser())


// app.use(express.static(path.join(__dirname, "public")));
app.use("/images", express.static(path.join(__dirname,"..", "public/images")));
app.use(express.urlencoded({ extended: true }));
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));


app.use("/user" , authRoute)
app.use("/recipe" , recipeRoute)


app.get("/" , (req , res) => {
    res.send ("Hello World")
})


module.exports = app