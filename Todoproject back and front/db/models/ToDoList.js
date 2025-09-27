import mongoose from "mongoose";




const todoListSchema=new mongoose.Schema({
title:{
    type:String,
    required:true,

},

price:{
    type:Number,
    required:true,

},

date:{
type:Date,
}

})


export const ToDo=mongoose.model("Todo",todoListSchema);