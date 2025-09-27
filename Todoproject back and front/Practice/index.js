console.log("hello world")
const arr=[1,2,3,4,5,6,7,8,9];


arr.push(20);
arr.unshift(50)
arr.pop();
arr.pop()

arr.shift()
arr.shift()

//access the last item of an array

console.log("yes this is an ::",arr[arr.length-1])

for  (let i=0;i<arr.length;i++){
    console.log("this is the value of an array::",arr[i])
}

console.log(arr.length)

//the data type of an array is object 
//the data type of an array in js is objectt
//the data type of an array in the js is object
// the data type of an array in the js is object 
//the data type of an array in the js is object \

console.log("the data type of aray",typeof(arr))
///arays methode are belwo how can you improve you langugae

//for each is the another method to loop over the array 


arr.forEach(function(val,i,arr){
console.log("value of an array",val ," ","index of an array::",i)


})

// how to merge arra

const arr2=["ahamd","rafique","lovve"]


const arr3=arr2.concat(arr);

arr3.forEach((val,i,arr3)=>{
console.log("this is an merged arrar::",val,"","this is an index::",i)

})


//searching in the array 

const i=arr3.indexOf("mad")


console.log(arr3.lastIndexOf("ahmd"))




console.log(arr2.includes("ahmad"))
//Slicing an array is importing concept 

//three point to remember 
//begin
//end 
///begin where to start the extraction
//where the end exraction should end (it is not included in the array )

const love=arr2.slice(0,1)
console.log(love)

const slicedarr=arr.slice(0,3)

console.log("sliced array::",slicedarr)


const Fruits=['apple',"banana","orange","love"]

const slicedFruit=Fruits.slice(0,2)

console.log(slicedFruit);


// splicing the array

const Splicing =[1,2,3,4,5,6,7,8,9];


Splicing.splice(5,2,20)
console.log(Splicing)
Splicing.splice(5,1)

console.log(Splicing)

//array iteration 
//one method is through simple loop 
// second method is through for each looop
// third  method is through the map method \


// her we descused map method how it works in js\

const names=['ahamd',"rafiue"," abara","siddique"]


//how to map above array do you know how to do that 
//it accept the arguments 
//value, index,array
//index ,array can be ommitt
//does not modify exiting arry 

names.map((name)=>{

console.log(name)

})


//filter method

//the array contian the elemenst that passed the test

const newname=names.filter((name)=>{
    return name!=="ahamd";
})
console.log(newname)
// js Class 

//js classes are special type of functions

// to create a js use the keyword class


class Fruit{

constructor(fruitname){
    this.name=fruitname;
}
// how to use this class


//to use this class we have to creat the object of this class

 fruit=new Fruit("apple");

}