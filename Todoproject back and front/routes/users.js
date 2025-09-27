import express, { urlencoded } from "express"


const router=express.Router()

//Mock data base//
const users=[
{    id:"1",
    first_name:"ahmad ",
    last_name:"Rafique",
    email:"ahamd334@gmail.com"
},

{    id:"2",
    first_name:"siddique ",
    last_name:"Rafique",
    email:"siddique334@gmail.com",
}

];




// getting the  list of user from this data base 
// how to do that 

router.get('/',(req,res)=>{

res.send(users);



})


// how to Create the Post 
// users end point

// we Post request to add data in data base .it accepts input from the client side and store in the data base 
//to create data in our API ,we will define a route that accept Post request and saves the data to the mock database 

 router.post("/",(req,res)=>{
    const user=req.body;
    console.log(user)
    users.push({...user,id:user.id})

   res.send(`${user.first_name}`)


 })

 //using params



router.get('/:id',(req,res)=>{

        const {id}=req.params;
     

        const founded=  users.find((user)=>user.id===id)
  console.log(founded)
        res.send(founded);


})

//patch

router.patch('/:id',(req,res)=>{

    const {first_name,last_name,email,id}=req.body;
 

    const user=  users.find((user)=>user.id===id)
 if(first_name)user.first_name=first_name;
    res.send("yes");


})


//delete



router.delete('/:id',(req,res)=>{

    const {id}=req.params;
 

    const founded=  users.filter((user)=>user.id !==id)
console.log(founded)
    res.send(`deleter${id}`);


})




export default router;