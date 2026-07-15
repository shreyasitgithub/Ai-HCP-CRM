import {useState} from "react";
import {useDispatch} from "react-redux";
import {addInteraction} from "../redux/interactionSlice";
import API from "../services/api";


function LogInteraction(){

const dispatch = useDispatch();


const [mode,setMode]=useState("form");


const [form,setForm]=useState({

    hcp:"",
    hospital:"",
    specialization:"",
    notes:"",
    followup:""

});


const [chat,setChat]=useState("");



function submitForm(e){

e.preventDefault();


const interaction={

id:Date.now(),

...form,

summary:form.notes

};


dispatch(addInteraction(interaction));


API.post(
"/api/interaction",
interaction
)
.then(()=>{
alert("Saved to backend");
})
.catch(()=>{
alert("Backend error");
});

alert("Interaction saved");


}



return (

<div style={{padding:"30px"}}>


<h1>
Log Interaction
</h1>


<button onClick={()=>setMode("form")}>
Form Mode
</button>


<button onClick={()=>setMode("chat")}>
AI Chat Mode
</button>



{
mode==="form" &&

<form onSubmit={submitForm}>


<input

placeholder="HCP Name"

onChange={
e=>setForm({...form,hcp:e.target.value})
}

/>


<br/>


<input

placeholder="Hospital"

onChange={
e=>setForm({...form,hospital:e.target.value})
}

/>


<br/>


<input

placeholder="Specialization"

onChange={
e=>setForm({...form,specialization:e.target.value})
}

/>


<br/>


<textarea

placeholder="Interaction Notes"

onChange={
e=>setForm({...form,notes:e.target.value})
}

/>


<br/>


<input

type="date"

onChange={
e=>setForm({...form,followup:e.target.value})
}

/>


<br/>


<button>
Save Interaction
</button>



</form>



}



{
mode==="chat" &&


<div>


<h3>
AI Assistant
</h3>


<textarea

placeholder="Example: Met Dr Rao at Apollo Hospital. Discussed diabetes medicine."

value={chat}

onChange={
e=>setChat(e.target.value)
}

/>


<br/>


<button>

Send to AI

</button>


</div>


}



</div>


)


}


export default LogInteraction;