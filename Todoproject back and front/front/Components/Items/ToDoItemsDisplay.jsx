import "./ToDoDisplayItems.css";


const ToDOItemDisplay=({title,price,day,month ,year})=>{



return(

<>
<div className="display-contianer">

<div className="to-do-list">
<div className="to-do-left">
    <div className="date">
   <h3>{day}</h3>
   <h3>{month}</h3>
   <h3>{year}</h3>

    </div>
<div className="to-title">
    {title}
</div>

</div>

<div className="to-do-right">

<p>{price}</p>
<button>Delete</button>

</div>





</div>


</div>


</>


)


}



export default  ToDOItemDisplay;