import react from "react";
import { useState } from "react";
export default function TodoForm({onAdd}){
    const[name , setName] = useState("");

    const handleSubmit=(e)=>{
        e.preventDefault()

        if(!name.trim()) return 
        onAdd({name})
        setName('');
    }
    return(
        <div>
            <form onSubmit = {handleSubmit}>
                <h2>Add to the todo list</h2> 
                <div className="form-3group">
                    <input
                    placeholder="Enter the task"
                    value={name}
                    onChange={(e)=>setName(e.target.value)} 
                    />

                </div> 
                <button type = "submit">Add Customer</button>
                
            </form>
        </div>
    )
}