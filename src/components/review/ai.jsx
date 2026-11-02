import axios from "axios";
import { useState } from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

function Ai(props) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");

  async function handleGenerate() {
    setLoading(true);
    setResult("");
    console.log(props.block)
    if(localStorage.getItem(props.block)){
        setResult(localStorage.getItem(props.block))
        setLoading(false)
    }
    else{
            try {

     
      const res = await axios.post("https://hostel-review-server.vercel.app/ai" , {
        block:props.block
       
      }
     )

      
      setResult(res.data)
      localStorage.setItem(props.block , res.data)
    } catch (err) {
      console.error(err);
    } finally {
        
      setLoading(false);
    }
  }

    }



  return (
    <div className="w-full max-w-md mx-auto p-4 bg-neutral-900 border border-neutral-800 rounded-2xl text-white space-y-4">
      
      <button
        onClick={handleGenerate}
        disabled={loading}
        className="w-full py-2.5 px-4 bg-purple-700 hover:bg-purple-600 disabled:opacity-50 active:scale-95 rounded-xl font-medium transition cursor-pointer"
      >
        {loading ? "Generating..." : "Generate AI Summary"}
      </button>

     
      {loading && (
        <div className="p-3 bg-neutral-950/60 rounded-xl space-y-2">
          <Skeleton
            baseColor="#262626"
            highlightColor="#404040"
            height={20}
            width="60%"
          />
          <Skeleton
            baseColor="#262626"
            highlightColor="#404040"
            count={3}
            height={14}
          />
        </div>
      )}

     
      {!loading && result && (
        <div className="p-4 bg-neutral-950 border border-neutral-800 rounded-xl text-neutral-300 text-sm leading-relaxed">
          {result}
        </div>
      )}
    </div>
  );
}

export default Ai;