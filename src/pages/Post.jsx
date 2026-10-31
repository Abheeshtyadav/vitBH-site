import axios from "axios"
import { useState } from "react"
import { useNavigate } from "react-router-dom";
function Post() {
    const [name, setname] = useState("")
    const [review, setreview] = useState("")
    const [room , setroom ] = useState("")
    const [sub , setsub ] = useState(false)
    const [err , seterr] = useState("")
    const navigate = useNavigate()
    async function subb(e) {
        e.preventDefault()
        console.log("done")
        setsub(true)
        try {
            const res = await axios.post("http://127.0.0.1:5000/testing", {
            name: name,
            review: review,
            room:room

        })
        if(res.status == 200 || res.status == 201){
            navigate('/')
        }
        console.log(res.status)

        }
        catch {
            seterr(e)
            console.log(err)
        }
        finally{
            setsub(false)
        }



    }
    return (



        <>
            <h1 className="text-white">I am working on a better ui for this page</h1>
            <form onSubmit={subb}>
                <h1 className="text-white">Name</h1>
                <input placeholder="Enter your name"
                    className="bg-black text-white"
                    required
                    onChange={(e) => {

                        setname(e.target.value)



                    }}
                    value={name}
                ></input>
                <div>
                    <textarea
                        className="bg-black text-white my-2 w-1/3"
                        placeholder="Enter your review"
                        required
                        onChange={(e) => {
                            setreview(e.target.value)

                        }}
                    />

                </div>
                <div>
                    <select className="bg-black text-white" name="room" id="room" required onChange={(e) => {
                        setroom(e.target.value)
                        
                    }}>
                        <option value="" disabled>Select room type</option>
                        <option value="2 bedded">2 bedded</option>
                        <option value="3 bedded">3 bedded</option>
                        <option value="4 bedded">4 bedded</option>
                        <option value="6 bedded">6 bedded</option>
                        <option value="8 bedded">8 bedded</option>
                    </select>
                </div>


                <div>
                    <button className="bg-green-700 p-2 rounded-2xl mt-3 hover:cursor-pointer active:scale-75"
                    disabled={sub}
                    >Submit</button>


                </div>


            </form>
            {err && (
                <h1 className="text-red-100">Error occured pls try again</h1>
            )
                
            

            }
        </>
    )
}

export default Post