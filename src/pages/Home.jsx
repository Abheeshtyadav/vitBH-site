import Top from "../components/home/mcard"
import anime from "../assets/anime.jpg"
import { VscWorkspaceTrusted } from "react-icons/vsc";
import { Link } from "react-router-dom";
import bh1 from '../assets/block1.jpeg'
import bh from '../assets/restb.jpeg'
import gh1 from '../assets/gh1.jpeg'
import gh2 from '../assets/gh2.jpeg'
import specialb from '../assets/sbg.jpeg'
import Teas from "../components/home/teas";
import Teav from "../components/home/teav";
import axios from "axios";
import { useEffect, useState } from "react";
function Home() {
    const [tea, settea] = useState([])
    const [refresh, setRefresh] = useState(0) 

    async function chai() {
        const c = await axios.get("https://hostel-review-server.vercel.app/teav")
        const carr = Object.values(c.data)
        settea(carr)
    }

    useEffect(() => {
        chai()
    }, [refresh])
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



        <div className="bg-gray-800  flex justify-center text-white p-2">

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                    <Top img={bh1} block = 'Block 1' lin='/review/bh1'/>
                </div>
                <div>
                    <Top img = {bh} block ='Rest of block' lin = '/review/bh'/>
                </div>
                <div>
                    <Top img = {gh1} block ='Girls hostel 1' lin = '/review/gh1'/>
                </div>
                 <div>
                    <Top img = {gh2} block ='Girls Hostel 2' lin = '/review/gh2'/>
                </div>
                <div>
                    <Top img = {specialb} block ='Special block' lin = '/review/specialb'/>
                </div>
                

            </div>


        



        </div>


        <div className="bg-gray-900 text-white  p-9">
            <div className="flex justify-center md:mx-30">
                <div>
                    <h1 className="font-[Pinyon_Script,cursive] text-8xl">Campus tea</h1>
                    <div>
                        <Teas onSubmitSuccess={() => setRefresh(prev => prev + 1)} />
                    </div>
                    <div className="bg-gray-600 rounded-2xl p-2 my-3">
                        {tea.map((e,i) =>(
                            <div key={i}>
                                <Teav name={e.name} tea={e.teaa} />
                                <hr></hr>
                            
                            </div>
                            

                        ))}
                    </div>

                </div>
                

                
            </div>


        </div>
        
        </>






        


    )
}

export default Home