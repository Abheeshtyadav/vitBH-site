import Top from "../components/home/mcard"
import anime from "../assets/anime.jpg"
import { VscWorkspaceTrusted } from "react-icons/vsc";
import { Link } from "react-router-dom";
function Home() {
    return (

        <>
        <div className="flex justify-center mt-7 ">
            <div className="m-7 p-4 gap-1">
                <div className="text-5xl text-amber-100 bg-gray-800 p-3 rounded-2xl">
                    <h1>Vit Bhopal hostel reviews</h1>
                </div>
                <div className=" text-white flex justify-center">
                    <div className="bg-gray-800 rounded-2xl p-3 mt-3 flex">
                        <div className="text-xl p-1">
                            <VscWorkspaceTrusted />

                        </div>
                        
                        <p>Verified reviews by trusted seniors</p>

                    </div>
                    
                </div>

            </div>
        </div>


        <div>
            
        </div>
        <div className="bg-gray-800 h-200 flex justify-center text-white">
            <div>
                <h1>Coming Soon</h1>
                <div className="m-4">
                    <Link to='/review/bh1'>Block 1</Link>

                </div>
                <div className="m-4">
                    <Link to='/review/bh'>Block 2,3,4,5,6,7,8</Link>

                </div>
                <div className="m-4">

                    <Link to='/review/gh1'>Girls hostel 1</Link>

                </div>

                <div className="m-4">
                    <Link to="/review/gh2">gh2</Link>

                </div>
                
                
                
                <div className="m-4">

                    <Link to="/review/specialb">Special block</Link>

                </div>
                
                


            </div>
        </div>
        
        </>






        


    )
}

export default Home