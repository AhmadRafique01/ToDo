import { Router } from "express";
import { TodolistCreated } from "../../Controller/Todo.controller.js";



const router=Router();

router.route("/createTodo").post(TodolistCreated);



export {router};

