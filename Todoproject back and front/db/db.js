
import mongoose, { modelNames } from "mongoose";
import { db_Name } from "../constent.js";
//import db connection is not working there so i provide their db url 

const dbConnection=async()=>{

try {
    await mongoose.connect("mongodb://localhost:27017/",{dbName:"todolist"})
    console.log("MONGO DB IS  CONNECTED")
} catch (error) {
     console.log("DB CONNECTION ERRO:!")
}



}



export default dbConnection;