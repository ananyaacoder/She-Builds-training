import { useState } from "react";
function MyCounter(){
    const [c,increment]=useState(1)
    return(
        <div className="container bg-success p-5 m-5 w-50 border border-solid">
        <h2>This is counter app</h2>
        <p>Count is {c}</p>
        <div>
        <button type="button" className="btn btn-info" onClick={()=>increment(c+1)}>Increment</button>
        <button type="button" className="btn btn-info ms-1" onClick={()=>increment(c-1)}>Decrement</button>
        </div>
        </div>
    )
}
export default MyCounter;