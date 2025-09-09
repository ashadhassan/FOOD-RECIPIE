const mongoose=require("mongoose")

const userSchema=mongoose.Schema({
    // name:{
    //     type:string,
    //     required:true,
    // },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true,
    }
},{timestamps:true})

module.exports=mongoose.model("User",userSchema)