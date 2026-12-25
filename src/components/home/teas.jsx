import axios from "axios"
import { useState } from "react"

function Teas(){
    const [name,setname] = useState("")
    const [tea , settea ]=useState("")
    const [load , setload ] = useState(false)
    async function submit(e){
        e.preventDefault()
        console.log(e)
                setload(true)
        const formdata = new FormData();
        formdata.append("name" , name)
        formdata.append("tea" , tea)
        try{
            const send = await axios.post("https://hostel-review-server.vercel.app/teas" , formdata)
            onSubmitSuccess() 
            setname("")
            settea("")
        }
        catch (error){
            console.log(error)
        }
        finally{
            setload(false)
        }
        
    }

    return(
        <>
        <form onSubmit={submit}>
            <div className=" rounded-2xl my-2 w-full">
                <input placeholder="Enter name" className="rounded-2xl p-2 bg-gray-700 w-full"
                onChange={(ch) =>{
                    console.log(ch.target.value)
                    setname(ch.target.value)
                }}
                value={name}
                required
                ></input>

            </div>
            <div>
                <textarea placeholder="Enter tea" className="rounded-2xl p-2 bg-gray-700 w-full min-h-30"
                onChange={(ch) => {
                    settea(ch.target.value)
                }}
                value={tea}
                required
                ></textarea>

            </div>

            <div className="w-full">
                <button className="p-2 w-full hover:cursor-pointer bg-green-600 rounded-2xl border-green-800 border disabled:bg-green-400 disabled:cursor-wait" 
                disabled={load}
                >{
                    load ? "Submitting..." : "submit"
                    }
                    </button>

            </div>
            
            
        </form>
        </>
    )
}

export default Teas