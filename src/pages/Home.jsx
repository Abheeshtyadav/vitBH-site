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



        <div className="bg-gray-800  flex justify-center text-white">

            <div className="grid grid-cols-3 gap-3">
                <div>
                    <Top/>
                </div>
                <div>
                    <Top/>
                </div>
                <div>
                    <Top/>
                </div>
                 <div>
                    <Top/>
                </div>
                

            </div>


        



        </div>
        
        </>






        


    )
}

export default Home