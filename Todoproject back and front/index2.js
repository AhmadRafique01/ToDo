

import dotenv from "dotenv"
import dbConnection from "./db/db.js";
import app from "./App.js";
dotenv.config();


dbConnection().then(()=>{
    console.log("db has been connected")
}).catch((error)=>{

    console.log("Db connectin ::",error)
});




app.listen(`${process.env.PORT}`,()=>{

    console.log("app is being listening",`${process.env.PORT}`)
})