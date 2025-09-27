import './Form.css';
import react, { useState } from 'react'
import axios from "axios"

const Form=({formdata})=>{

const [title,setTitle]=useState();
const [price,setPrice]=useState();

console.log("i am a title: above the ",title,price)

const onSumitHandler=()=>{



    formdata(title,price);
    posttoDo();
}

const posttoDo=async()=>{
  await axios.post("http://localhost:3000/api/v1/users/createTodo",{title,price})
  .then((res)=>{
    console.log(res);
  }).catch(err=>console.log("this is an err:",err))


}


    return(

<>

<div className="form-wrapper">

<h3>To DO Form {title}  </h3>
<div className="to-do-items">
<div className="item">
<label htmlFor="">
Title
</label>

<input type="text"  onChange={(e)=>setTitle(e.target.value)}/>

</div>

<div className="item">
<label htmlFor="">
Price
</label>

<input type="text"  onChange={(e)=>setPrice(e.target.value)} />

</div>

<button onClick={onSumitHandler}>ADD</button>
</div>

</div>


</>


    )
}


export default Form;