import { useState } from "react";
import ToDOItemDisplay from "../Components/Items/ToDoItemsDisplay";
import Nav from "../Components/Nav/Nav";
import Form from "../Components/TodoList/InputForm/Form";
import "./App.css";
import { Routes,Route } from "react-router-dom";
import AddUser from "../ReactLearning/AddUser.jsx";
const App=()=>{

{/*
    const todoData=[{
id:"1",
title:"books",
price:"50",
day:23,
month:2,
year:2024,

    },
    {
        id:"2",
        title:"shopping",
        price:"400",
        day:13,
        month:1,
        year:2024,
        
            },
            {
                id:"3",
                title:"Fee",
                price:"500",
                day:12,
                month:4,
                year:2024,
                
                    },
                    {
                        id:"4",
                        title:"laptop",
                        price:"300",
                        day:3,
                        month:2,
                        year:2024,
                        
                            },

]
const [todo,setToDo]=useState(todoData);



const formdata=(  title,price)=>{

console.log("i am from the app component::",{title,price});
setToDo(prev=>{return[...prev,{title:title,price:price}]})

}
*/}
return(

<>


{/*
<Nav></Nav>

<div className="to-do-form">

<Routes>
    <Route path="/" element={ <Form  formdata={formdata}></Form>}></Route>
    
    </Routes>

</div>

<div className="to-do-items-container">
{

    todo.map((todo)=>{

return <ToDOItemDisplay key={todo.id} title={todo.title} price={todo.price} day={todo.day} 
month={todo.month} year={todo.year}></ToDOItemDisplay>

    })

}
</div>*/}

<AddUser></AddUser>

</>

)

}


export default App;