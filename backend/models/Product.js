const mongoose=require("mongoose")





const productSchema=new mongoose.Schema({
    name:{
        type:String,
        required:false
    },
    desc:{
        type:String,
        required:false
    },
    price:{
        type:String,
        required:false
    },
    category:{
        type:String,
        required:false
    },
    unit:{
        type:String,
        required:false

    },
    image:{
        type:String,
        required:false
    },
    isActive:{
        type:Boolean,
        required:false
    }

}, {timestamps:true})

module.exports=mongoose.model("Product", productSchema)