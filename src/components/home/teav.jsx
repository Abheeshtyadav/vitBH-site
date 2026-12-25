import { useState } from "react"

function Teav(props){
    
    return(
        <>
        <div>
            <div className="flex justify-center text-2xl decoration-1 underline"> 
                <h1>{props.name}</h1>
            </div>
            <div className="overflow-auto">
                <p>{props.tea}</p>
            </div>
        </div>
        </>
    )
}
export default Teav