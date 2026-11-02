import { useParams } from "react-router-dom"
import Lay from "../components/review/lay"
import Rev from "../components/review/rev"
import bh1 from '../assets/block1.jpeg'
import bh from '../assets/restb.jpeg'
import gh1 from '../assets/gh1.jpeg'
import gh2 from '../assets/gh2.jpeg'
import specialb from '../assets/sbg.jpeg'
import { Link } from "react-router-dom"
import { IoMdArrowBack } from "react-icons/io";

import Ai from "../components/review/ai"
const hostelData = {
  bh1: {
    name: "Block 1(Boys Block)",
    rooms: "Double/Triple/4 Bedded/6 Bedded/8 Bedded",
    mess: "renessense",
    air: "Ac and non ac rooms available",
    wifi: "",
    extra: "",
    laundry: "₹10 per garment + ₹5 for ironing",
    img: bh1
  },
  bh: {
    name: "Premium Boys block",
    rooms: "Double/Triple/4 Bedded",
    mess: "Mayuri , safal , jmd , anchor",
    air: "ac and non ac",
    wifi: "10 mbps unlimited data",
    extra: "",
    laundry: "₹10 per garment + ₹5 for ironing",
    img: bh
  },
  gh1: {
    name: "Block 1(Girls block)",
    rooms: "Double/Triple/4 Bedded/6 Bedded/8 Bedded",
    mess: "Mayuri girls block1",
    air: "AC and Non ac rooms",
    wifi: "10mbps unlimited data",
    extra: "",
    laundry: "₹10 per garment + ₹5 for ironing",
    img: gh1
  },
  gh2: {
    name: "Block 2(Girls block)",
    rooms: "Double/Triple/4 Bedded/6 Bedded/8 Bedded",
    mess: "Mayuri Girls Block 2",
    air: "AC and Non Ac rooms",
    wifi: "10 mbps unlimited data",
    extra: "",
    laundry: "₹10 per garment + ₹5 for ironing",
    img: gh2
  },
  specialb: {
    name: "Special block",
    rooms: "Double bedded with attatched washroom and a balcony",
    mess: "No data",
    air: "Ac rooms",
    wifi: "10 mbps unlimited data",
    extra: "",
    laundry: "₹10 per garment + ₹5 for ironing",
    img: specialb
  }
}

function Review() {
  
  const { id } = useParams()
  const curr = hostelData[id]
  
  console.log(curr)
  

  if (!curr) {
    return <div className="p-8 text-center text-gray-600">Hostel not found.</div>
  }





  return (
    <>
    <div className="md:mx-50 mx-5">
        <div className="text-white text-2xl p-1 flex justify-between">
            <div>
                <h1>{curr.name}</h1>

            </div>
            <div className="flex">
                <div className="text-blue-700 p-2 decoration underline">
                    <IoMdArrowBack />
                </div>
                <div>
                    <Link to='/' className="text-blue-700 decoration underline"> Go back</Link>

                </div>
                
                
                
            </div>
            
             
        </div>
        

    </div>
   
    
    <div className="rounded-2xl md:mx-50 mt-5 mx-5">
        
        
      <Lay img={curr.img} rooms={curr.rooms} mess = {curr.mess} wifi={curr.wifi} air={curr.air} extra={curr.extra}  laundry={curr.laundry}/>
    </div>

    <div className="border border-black rounded-2xl mx-5 md:mx-50 mt-5 gap-3 text-white">
    <Ai block = {curr.name}/>

      

    </div>

    <div className="border border-black rounded-2xl mx-5 md:mx-50 mt-5 gap-3">
        <div className="flex justify-center bg-gray-950 p-4 text-5xl rounded-t-2xl">
            <h1 className="text-white">Reviews</h1>

        </div>

        <div>
            <Rev hos={id}/>

        </div>





        <div className="flex justify-center bg-gray-950 p-4 text-5xl rounded-b-2xl">
            <h1 className="text-white">End of the list</h1>

        </div>
        

    </div>

    </>
  )
}

export default Review