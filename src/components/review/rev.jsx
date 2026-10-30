import axios from "axios"
import { useEffect, useState } from "react"

import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';

function Rev(props) {
  const [load, setload] = useState(true)
  const [reviews, setreviews] = useState([])
  const [modal , setmodal] = useState(false)

  async function getdata() {
    try {
      setload(true)
      const res = await axios.get(`https://hostel-review-server.vercel.app/whichblock/abheesht/${props.hos}`)
      
      const reviewsArray = Object.values(res.data)
      setreviews(reviewsArray)
    } catch (err) {
      console.error("Error loading reviews:", err)
      setreviews([])
    } finally {
      setload(false)
    }
  }

  useEffect(() => {
    if (props.hos) {
      getdata()
    }
  }, [props.hos])

  if (load) {
    return (
      <>
      
      <div className="bg-gray-700 text-white mt-3 mb-3 p-4 rounded-xl">
        <Skeleton className="mb-2" height={24}/>
        <hr className="my-2 border-gray-500" />
        <Skeleton  count={7} className="mt-1"/>

              <hr className="border-gray-600" />
    <div className="p-3">
      <div 
        
        className="w-64 h-48 overflow-hidden rounded-xl bg-gray-800 border border-gray-600/50 cursor-pointer group relative"
      >

        <Skeleton height={200}/>

       
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-xs font-medium text-white">
          
        </div>
      </div>
    </div>
      </div>



      </>
      
    )
  }

  if (reviews.length === 0) {
    return (
      <div className="bg-gray-700 text-white mt-3 mb-3 p-4 rounded-xl">
        <p className="text-base text-gray-300">No reviews found for this block.</p>
      </div>
    )
  }

  return (
    <>
      {reviews.map((rev, index) => (
        <div key={index} className="bg-gray-700 text-white mt-3 mb-3  overflow-hidden">
          <div>
            <div className="text-2xl p-3 flex justify-between">
              <div>
                <h1>{index + 1}. {rev.name || "Anonymous"}</h1>

              </div>
              <div className="bg-blue-700 p-2 rounded-2xl text-sm">
                <p>{rev.roomt}</p>
              </div>
            

              
            </div>
            <hr className="border-gray-600" />
            <div className="text-base p-3">
              <p>{rev.revieww}</p>
            </div>
            <hr className="border-gray-600" />


{rev.images && (
  <>
    <hr className="border-gray-600" />
    <div className="p-3">
      <div 
        onClick={() => setmodal(rev.images)} 
        className="w-64 h-48 overflow-hidden rounded-xl bg-gray-800 border border-gray-600/50 cursor-pointer group relative"
      >
        <img 
          src={rev.images} 
          alt={`Review by ${rev.name || "Anonymous"}`} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
          onError={(e) => {
           
            e.currentTarget.parentElement.style.display = 'none';
          }}
        />
       
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-xs font-medium text-white">
          taken by {rev.name}
        </div>
      </div>
    </div>
  </>
)}
 
            
            
          </div>
        </div>
      ))}



      
    </>
  )
}

export default Rev