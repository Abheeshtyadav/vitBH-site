import axios from "axios"
import { useEffect, useState } from "react"

import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';

function Rev(props) {
  const [load, setload] = useState(true)
  const [reviews, setreviews] = useState([])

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
      <div className="bg-gray-700 text-white mt-3 mb-3 p-4 rounded-xl">
        <Skeleton className="mb-2" height={24}/>
        <hr className="my-2 border-gray-500" />
        <Skeleton  count={7} className="mt-1"/>
      </div>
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
            <div className="text-2xl p-3">
              <h1>{rev.name || "Anonymous"}</h1>
            </div>
            <hr className="border-gray-600" />
            <div className="text-base p-3">
              <p>{rev.revieww}</p>
            </div>
          </div>
        </div>
      ))}
    </>
  )
}

export default Rev