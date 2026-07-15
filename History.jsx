import { useSelector } from "react-redux";


function History(){

const interactions = useSelector(
state=>state.interaction.interactions
);


return(

<div style={{padding:"30px"}}>

<h1>
Interaction History
</h1>


{
interactions.length===0 ?

<p>No interactions found</p>


:

interactions.map(item=>(

<div
key={item.id}
style={{
border:"1px solid #ccc",
padding:"15px",
margin:"10px"
}}
>

<h3>{item.hcp}</h3>

<p>
Hospital: {item.hospital}
</p>

<p>
Specialization: {item.specialization}
</p>

<p>
Notes: {item.notes}
</p>

<p>
Follow Up: {item.followup}
</p>


</div>


))


}


</div>


)

}


export default History;