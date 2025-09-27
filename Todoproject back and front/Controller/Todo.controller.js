import { ToDo } from "../db/models/ToDoList.js";

import mongoose from "mongoose";


const TodolistCreated=async(req,res)=>{


  console.log("i am called")
console.log(req.body);
const {title,price}=req.body;
 const newTodo= await new ToDo({
    title:title,
    price:price,
    date:new Date,
 })
res.send({success:"ok"})
  newTodo.save();

}




export {TodolistCreated}