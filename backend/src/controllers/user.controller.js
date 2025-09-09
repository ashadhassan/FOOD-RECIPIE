const userModel = require ("../models/user.model")
const jwt = require ("jsonwebtoken")
const bcrypt= require ("bcryptjs")


const userSignUp = async (req, res) => {
    const { email, password } = req.body
    if (!email || !password) {
        return res.status(400).json({ message: "Email and password is required" })
    }
    const user = await userModel.findOne({ email })
    if (user) {
        return res.status(400).json({ error: "Email is already exist" })
    }
    const hashPwd = await bcrypt.hash(password, 10)
    const newUser = await userModel.create({
        email, password: hashPwd
    })
    const token = jwt.sign({ email, id: newUser._id }, process.env.SECRET_KEY)
    res.cookie("token" , token)

    return res.status(200).json({ message:"Sign up successfully" ,
        user:{
            email:newUser.email,
            id:newUser._id
        },
        token
    })
}

const userLogin = async (req, res) => {
    const { email, password } = req.body
    if (!email || !password) {
        return res.status(400).json({ message: "Email and password is required" })
    }
    const user = await userModel.findOne({ email })
    if (!user) {
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }

    const token = jwt.sign(
        { id: user._id, email },
        process.env.SECRET_KEY
    )

    res.cookie("token", token)

    return res.status(200).json({
        message: "User logged in successfully",
        user: {
            _id: user._id,
            email: user.email,
        },
        token
    })
}


const getUser = async (req, res) => {
    try {
        const user = await userModel.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }
        res.json({ email: user.email });
    } catch (error) {
        res.status(500).json({ error: "Server error" });
    }
};


module.exports = { userLogin, userSignUp, getUser }